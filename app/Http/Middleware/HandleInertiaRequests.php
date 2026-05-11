<?php

namespace App\Http\Middleware;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    protected $rootView = 'app';

    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    public function share(Request $request): array
    {
        return array_merge(parent::share($request), [
            'csrf_token' => csrf_token(),
            'ads' => [
                'enabled' => filter_var(env('ADS_ENABLED', false), FILTER_VALIDATE_BOOLEAN),
                'pushpopup_script_url' => env('PUSHPOPUP_SCRIPT_URL'),
                'pushpopup_zone_id' => env('PUSHPOPUP_ZONE_ID'),
            ],

            'auth' => [
                'user' => $request->user() ? [
                    'id' => $request->user()->id,
                    'name' => $request->user()->name,
                    'email' => $request->user()->email,
                    'phone' => $request->user()->phone ?? null,
                    'role' => $request->user()->role ?? 'user',
                    'avatar_url' => $request->user()->avatar_url ?? null,
                    'email_verified_at' => $request->user()->email_verified_at,
                ] : null,
            ],

            'flash' => [
                'success' => fn () => $request->session()->get('success'),
                'error' => fn () => $request->session()->get('error'),
                'warning' => fn () => $request->session()->get('warning'),
            ],

            'cartCount' => fn () => $this->cartCount($request),
        ]);
    }

    private function cartCount(Request $request): int
    {
        if (! Schema::hasTable('cart_items')) {
            return 0;
        }

        $query = DB::table('cart_items');

        if ($request->user() && Schema::hasColumn('cart_items', 'user_id')) {
            $query->where('user_id', $request->user()->id);
        } elseif (Schema::hasColumn('cart_items', 'session_id')) {
            $query->where('session_id', $request->session()->getId());
        } else {
            return 0;
        }

        if (Schema::hasColumn('cart_items', 'quantity')) {
            return (int) $query->sum('quantity');
        }

        return (int) $query->count();
    }
}
