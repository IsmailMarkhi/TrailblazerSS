<?php

namespace App\Http\Controllers;

use App\Models\CartItem;
use App\Models\Order;
use App\Models\OrderItem;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;
use App\Services\CjFulfillmentService;

class PaypalCheckoutController extends Controller
{
    private function accessToken(): string
    {
        $clientId = config('paypal.client_id');
        $secret = config('paypal.client_secret');

        if (! $clientId || ! $secret) {
            abort(500, 'Missing PayPal Client ID or Secret.');
        }

        $response = Http::withBasicAuth($clientId, $secret)
            ->asForm()
            ->post(config('paypal.base_url') . '/v1/oauth2/token', [
                'grant_type' => 'client_credentials',
            ]);

        if (! $response->successful()) {
            Log::error('PayPal access token failed', [
                'status' => $response->status(),
                'body' => $response->json(),
            ]);

            abort(500, 'Unable to authenticate with PayPal.');
        }

        return $response->json('access_token');
    }

    public function createOrder(Request $request): JsonResponse
    {
        $user = $request->user();

        $cartItems = CartItem::query()
            ->with('product')
            ->where('user_id', $user->id)
            ->get();

        if ($cartItems->isEmpty()) {
            return response()->json(['message' => 'Cart is empty.'], 422);
        }

        $total = $cartItems->sum(function ($item) {
            return (float) ($item->product?->price ?? 0) * (int) $item->quantity;
        });

        if ($total <= 0) {
            return response()->json(['message' => 'Invalid cart total.'], 422);
        }

        $token = $this->accessToken();

        $response = Http::withToken($token)
            ->acceptJson()
            ->asJson()
            ->post(config('paypal.base_url') . '/v2/checkout/orders', [
                'intent' => 'CAPTURE',
                'purchase_units' => [
                    [
                        'amount' => [
                            'currency_code' => config('paypal.currency', 'USD'),
                            'value' => number_format($total, 2, '.', ''),
                        ],
                        'description' => 'Trailblazer Store payment',
                    ],
                ],
                'application_context' => [
                    'brand_name' => 'Trailblazer Store',
                    'user_action' => 'PAY_NOW',
                    'shipping_preference' => 'NO_SHIPPING',
                ],
            ]);

        if (! $response->successful()) {
            Log::error('PayPal create order failed', [
                'status' => $response->status(),
                'body' => $response->json(),
            ]);

            return response()->json([
                'message' => 'Unable to create PayPal order.',
                'paypal_error' => $response->json(),
            ], 500);
        }

        return response()->json([
            'id' => $response->json('id'),
        ]);
    }

    public function captureOrder(Request $request, string $paypalOrderId): JsonResponse
    {
        $user = $request->user();

        $cartItems = CartItem::query()
            ->with('product')
            ->where('user_id', $user->id)
            ->get();

        if ($cartItems->isEmpty()) {
            return response()->json(['message' => 'Cart is empty.'], 422);
        }

        $token = $this->accessToken();

        $response = Http::withToken($token)
            ->acceptJson()
            ->withHeaders([
                'Content-Type' => 'application/json',
                'PayPal-Request-Id' => 'capture-' . $paypalOrderId,
            ])
            ->withBody('{}', 'application/json')
            ->post(config('paypal.base_url') . "/v2/checkout/orders/{$paypalOrderId}/capture");

        $paypalData = $response->json();

        if (! $response->successful()) {
            Log::error('PayPal capture failed', [
                'paypal_order_id' => $paypalOrderId,
                'status' => $response->status(),
                'body' => $paypalData,
            ]);

            return response()->json([
                'message' => data_get($paypalData, 'message', 'Unable to capture PayPal payment.'),
                'paypal_error' => $paypalData,
            ], 500);
        }

        $captureId = data_get($paypalData, 'purchase_units.0.payments.captures.0.id');

        $order = DB::transaction(function () use ($user, $cartItems, $paypalOrderId, $captureId) {
            $subtotal = $cartItems->sum(function ($item) {
                return (float) ($item->product?->price ?? 0) * (int) $item->quantity;
            });

            $shipping = 0;
            $total = $subtotal + $shipping;

            $order = Order::create([
                'order_number' => 'TB-' . now()->format('Ymd') . '-' . strtoupper(Str::random(6)),
                'user_id' => $user->id,
                'customer_name' => $user->name,
                'customer_email' => $user->email,
                'customer_phone' => $user->phone ?? 'N/A',
                'shipping_address' => $user->shipping_address ?? 'Not provided',
                'subtotal' => number_format($subtotal, 2, '.', ''),
                'shipping_price' => number_format($shipping, 2, '.', ''),
                'total' => number_format($total, 2, '.', ''),
                'payment_method' => 'paypal',
                'payment_status' => 'paid',
                'order_status' => 'paid',
                'tracking_number' => null,
                'tracking_carrier' => null,
                'payment_reference' => $captureId ?: $paypalOrderId,
            ]);

            foreach ($cartItems as $item) {
                $price = (float) ($item->product?->price ?? 0);
                $quantity = (int) $item->quantity;

                OrderItem::create([
                    'order_id' => $order->id,
                    'product_id' => $item->product_id,
                    'product_name' => $item->product?->name ?? 'Product',
                    'unit_price' => number_format($price, 2, '.', ''),
                    'quantity' => $quantity,
                    'total' => number_format($price * $quantity, 2, '.', ''),
                ]);
            }

            CartItem::query()
                ->where('user_id', $user->id)
                ->delete();

            return $order;
        });

        $cjResult = null;

        if (config('cj.auto_fulfill')) {
            try {
                $cjResult = app(CjFulfillmentService::class)->sendOrder($order->fresh(['items.product', 'user']));
            } catch (\Throwable $e) {
                Log::error('CJ auto fulfillment crashed', [
                    'order_id' => $order->id,
                    'message' => $e->getMessage(),
                ]);

                $order->update([
                    'cj_status' => 'failed',
                    'cj_error' => $e->getMessage(),
                ]);

                $cjResult = [
                    'success' => false,
                    'message' => $e->getMessage(),
                ];
            }
        }

        Log::info('PayPal payment captured and order created', [
            'paypal_order_id' => $paypalOrderId,
            'order_id' => $order->id,
            'cj_result' => $cjResult,
        ]);

        return response()->json([
            'success' => true,
            'order_id' => $order->id,
            'order_number' => $order->order_number,
            'paypal_order_id' => $paypalOrderId,
            'paypal_capture_id' => $captureId,
            'cj' => $cjResult,
        ]);
    }
}
