<?php

namespace App\Http\Controllers;

use App\Models\CartItem;
use App\Models\Order;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Schema;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(Request $request): Response|RedirectResponse
    {
        $user = $request->user();

        if ($user->role === 'admin') {
            return redirect()->route('admin.dashboard');
        }

        $orders = Order::query()
            ->where('customer_email', $user->email)
            ->latest()
            ->take(10)
            ->get();

        $cartItems = collect();

        if (class_exists(CartItem::class) && Schema::hasTable('cart_items')) {
            $query = CartItem::query()->with('product');

            if (Schema::hasColumn('cart_items', 'user_id')) {
                $query->where('user_id', $user->id);
            } elseif (Schema::hasColumn('cart_items', 'session_id')) {
                $query->where('session_id', session()->getId());
            }

            $cartItems = $query->latest()->get();
        }

        return Inertia::render('Dashboard', [
            'orders' => $orders,
            'cartItems' => $cartItems,
            'supportEmail' => 'trailblazersportsshoes@zohomail.com',
        ]);
    }
}