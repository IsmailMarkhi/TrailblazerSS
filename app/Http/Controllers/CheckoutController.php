<?php

namespace App\Http\Controllers;

use App\Models\CartItem;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CheckoutController extends Controller
{
    public function index(Request $request): Response
    {
        $user = $request->user();

        $cartItems = CartItem::query()
            ->with('product')
            ->where('user_id', $user->id)
            ->get()
            ->map(function (CartItem $item) {
                $price = (float) ($item->product?->price ?? 0);
                $quantity = (int) $item->quantity;
                $item->total = number_format($price * $quantity, 2, '.', '');

                return $item;
            });

        $subtotal = $cartItems->sum(fn ($item) => (float) $item->total);
        $shipping = 0;
        $total = $subtotal + $shipping;

        return Inertia::render('Checkout/Index', [
            'cartItems' => $cartItems,
            'subtotal' => number_format($subtotal, 2, '.', ''),
            'shipping' => number_format($shipping, 2, '.', ''),
            'total' => number_format($total, 2, '.', ''),
            'storePaymentName' => config('payments.store_payment_name', 'Trailblazer Store'),
            'paypalPaymentLink' => config('payments.paypal_payment_link'),
            'user' => [
                'name' => $user->name,
                'email' => $user->email,
                'phone' => $user->phone,
            ],
        ]);
    }
}
