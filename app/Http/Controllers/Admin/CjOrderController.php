<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Services\CjFulfillmentService;
use Illuminate\Http\RedirectResponse;

class CjOrderController extends Controller
{
    public function send(Order $order, CjFulfillmentService $cj): RedirectResponse
    {
        $result = $cj->sendOrder($order);

        if (! $result['success']) {
            return back()->withErrors([
                'cj' => $result['message'] ?? 'CJ order failed.',
            ]);
        }

        return back()->with('success', 'Order sent to CJ successfully.');
    }
}
