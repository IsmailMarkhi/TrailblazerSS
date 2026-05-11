<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class OrderController extends Controller
{
    public function index(Request $request): Response
    {
        $status = $request->query('status', 'all');

        $orders = Order::query()
            ->with(['user', 'items'])
            ->when($status !== 'all', fn ($q) => $q->where('order_status', $status))
            ->latest()
            ->get();

        $stats = [
            'all' => Order::count(),
            'paid' => Order::where('payment_status', 'paid')->count(),
            'processing' => Order::where('order_status', 'processing')->count(),
            'preparing' => Order::where('order_status', 'preparing')->count(),
            'shipped' => Order::where('order_status', 'shipped')->count(),
            'delivered' => Order::where('order_status', 'delivered')->count(),
        ];

        return Inertia::render('Admin/Orders/Index', [
            'orders' => $orders,
            'stats' => $stats,
            'activeStatus' => $status,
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
            'order_status' => ['required', 'string', 'in:paid,processing,preparing,shipped,delivered,cancelled'],
            'tracking_number' => ['nullable', 'string', 'max:150'],
            'tracking_carrier' => ['nullable', 'string', 'max:150'],
        ]);

        $order->update([
            'order_status' => $validated['order_status'],
            'tracking_number' => $validated['tracking_number'] ?? $order->tracking_number,
            'tracking_carrier' => $validated['tracking_carrier'] ?? $order->tracking_carrier,
        ]);

        return back()->with('success', 'Order workflow updated successfully.');
    }
}
