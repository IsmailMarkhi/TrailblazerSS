<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\CartItem;
use App\Models\Order;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class OrderController extends Controller
{
    public function index(): Response
    {
        $orders = Order::query()
            ->with('user')
            ->latest()
            ->get();

        return Inertia::render('Admin/Orders/Index', [
            'orders' => $orders,
        ]);
    }

    public function show(Order $order): Response
    {
        $order->load(['items.product', 'user']);

        return Inertia::render('Admin/Orders/Show', [
            'order' => $order,
        ]);
    }

    public function update(Request $request, Order $order): RedirectResponse
    {
        $validated = $request->validate([
            'payment_status' => ['nullable', 'string', 'in:pending,paid,failed,refunded'],
            'order_status' => ['nullable', 'string', 'in:pending,processing,shipped,delivered,cancelled'],
            'tracking_number' => ['nullable', 'string', 'max:120'],
            'tracking_carrier' => ['nullable', 'string', 'max:120'],
        ]);

        $oldPaymentStatus = $order->payment_status;

        $order->fill(array_filter($validated, fn ($value) => $value !== null));

        if (($validated['payment_status'] ?? null) === 'paid') {
            $order->payment_status = 'paid';

            if ($order->order_status === 'pending') {
                $order->order_status = 'processing';
            }

            if ($order->user_id) {
                CartItem::where('user_id', $order->user_id)->delete();
            }
        }

        if (($validated['payment_status'] ?? null) !== 'paid' && $oldPaymentStatus === 'paid') {
            // Do not restore cart automatically. Admin can handle exceptional cases manually.
        }

        $order->save();

        return back()->with('success', 'Order updated successfully.');
    }
}
