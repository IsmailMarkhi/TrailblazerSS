<?php

namespace App\Http\Controllers;

use App\Models\Order;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class TrackingController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Tracking/Index', [
            'searched' => false,
            'order' => null,
        ]);
    }

    public function show(Request $request): Response
    {
        $validated = $request->validate([
            'order_number' => ['required', 'string', 'max:120'],
            'email' => ['required', 'email', 'max:255'],
        ]);

        $order = Order::query()
            ->with('items')
            ->where('order_number', trim($validated['order_number']))
            ->where('customer_email', strtolower(trim($validated['email'])))
            ->first();

        return Inertia::render('Tracking/Index', [
            'searched' => true,
            'order' => $order,
        ]);
    }
}