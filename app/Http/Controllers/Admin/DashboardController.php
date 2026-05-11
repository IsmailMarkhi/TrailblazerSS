<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\User;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Dashboard', [
            'stats' => [
                'users' => User::count(),
                'clients' => User::where('role', 'user')->count(),
                'admins' => User::where('role', 'admin')->count(),
                'orders' => Order::count(),
                'pendingOrders' => Order::where('order_status', 'pending')->count(),
                'paidOrders' => Order::where('payment_status', 'paid')->count(),
                'revenue' => Order::where('payment_status', 'paid')->sum('total'),
            ],

            'users' => User::query()
                ->select('id', 'name', 'email', 'phone', 'role', 'email_verified_at', 'created_at')
                ->latest()
                ->take(10)
                ->get(),

            'orders' => Order::query()
                ->latest()
                ->take(10)
                ->get(),
        ]);
    }
}