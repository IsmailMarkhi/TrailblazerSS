<?php

namespace App\Services;

use App\Models\Order;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class CjFulfillmentService
{
    public function sendOrder(Order $order): array
    {
        $order->loadMissing(['items.product', 'user']);

        if (! config('cj.access_token')) {
            return $this->fail($order, 'CJ_ACCESS_TOKEN is missing.');
        }

        if ($order->cj_order_id) {
            return [
                'success' => true,
                'message' => 'Order already sent to CJ.',
                'cj_order_id' => $order->cj_order_id,
            ];
        }

        $payload = $this->buildPayload($order);

        $response = Http::withHeaders([
            'CJ-Access-Token' => config('cj.access_token'),
            'platformToken' => config('cj.platform_token', ''),
            'Content-Type' => 'application/json',
        ])->post(config('cj.base_url') . '/shopping/order/createOrderV3', $payload);

        $json = $response->json();

        if (! $response->successful() || data_get($json, 'success') === false || data_get($json, 'result') === false) {
            Log::error('CJ create order failed', [
                'order_id' => $order->id,
                'status' => $response->status(),
                'payload' => $payload,
                'response' => $json,
            ]);

            return $this->fail($order, data_get($json, 'message', 'CJ create order failed.'));
        }

        $cjOrderId =
            data_get($json, 'data.orderId')
            ?? data_get($json, 'data.cjOrderId')
            ?? data_get($json, 'data.orderNum')
            ?? data_get($json, 'data.0.orderId');

        $cjPayUrl =
            data_get($json, 'data.cjPayUrl')
            ?? data_get($json, 'data.payUrl')
            ?? data_get($json, 'data.paymentUrl');

        $order->update([
            'cj_order_id' => $cjOrderId,
            'cj_status' => $cjPayUrl ? 'payment_required' : 'created',
            'cj_pay_url' => $cjPayUrl,
            'cj_error' => null,
            'cj_sent_at' => now(),
            'order_status' => $cjPayUrl ? 'processing' : 'preparing',
        ]);

        Log::info('CJ order created', [
            'order_id' => $order->id,
            'cj_order_id' => $cjOrderId,
            'cj_pay_url' => $cjPayUrl,
            'response' => $json,
        ]);

        return [
            'success' => true,
            'cj_order_id' => $cjOrderId,
            'cj_pay_url' => $cjPayUrl,
            'response' => $json,
        ];
    }

    private function buildPayload(Order $order): array
    {
        $items = $order->items->map(function ($item) {
            $product = $item->product;

            return [
                'vid' => $product?->cj_variant_id ?? $product?->cj_vid ?? $product?->variant_id,
                'quantity' => (int) $item->quantity,
            ];
        })->filter(fn ($item) => ! empty($item['vid']))->values()->all();

        if (empty($items)) {
            throw new \RuntimeException('No CJ variant ID found. Import product must save cj_variant_id / cj_vid.');
        }

        [$firstName, $lastName] = $this->splitName($order->customer_name ?: $order->user?->name ?: 'Customer');

        return [
            'payType' => config('cj.pay_type', 3),
            'orderNumber' => $order->order_number,
            'shippingAddress' => $order->shipping_address ?: 'Not provided',
            'shippingCustomerName' => $order->customer_name ?: $order->user?->name ?: 'Customer',
            'shippingCountryCode' => 'MA',
            'shippingCountry' => 'Morocco',
            'shippingProvince' => 'Rabat-Sale-Kenitra',
            'shippingCity' => 'Rabat',
            'shippingZip' => '10000',
            'shippingPhone' => $order->customer_phone ?: '0600000000',
            'shippingEmail' => $order->customer_email ?: $order->user?->email,
            'firstName' => $firstName,
            'lastName' => $lastName,
            'products' => $items,
            'remark' => 'Trailblazer paid order ' . $order->order_number,
        ];
    }

    private function splitName(string $name): array
    {
        $parts = preg_split('/\s+/', trim($name));

        return [
            $parts[0] ?? 'Customer',
            count($parts) > 1 ? implode(' ', array_slice($parts, 1)) : 'Client',
        ];
    }

    private function fail(Order $order, string $message): array
    {
        $order->update([
            'cj_status' => 'failed',
            'cj_error' => $message,
        ]);

        return [
            'success' => false,
            'message' => $message,
        ];
    }
}
