<?php

namespace App\Http\Controllers;

use App\Models\Order;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class OrderController extends Controller
{
    public function show(Request $request, Order $order): Response
    {
        abort_unless(
            $order->user_id === $request->user()->id ||
            $order->customer_email === $request->user()->email,
            403
        );

        $order->load('items');

        return Inertia::render('Orders/Show', [
            'order' => $order,
            'supportEmail' => 'trailblazersportsshoes@zohomail.com',
        ]);
    }
}