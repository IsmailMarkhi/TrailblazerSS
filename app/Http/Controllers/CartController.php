<?php

namespace App\Http\Controllers;

use App\Models\CartItem;
use App\Models\Product;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class CartController extends Controller
{
    private function sessionId(Request $request): string
    {
        if (! $request->session()->has('cart_session_id')) {
            $request->session()->put('cart_session_id', (string) Str::uuid());
        }

        return $request->session()->get('cart_session_id');
    }

    private function cartQuery(Request $request)
    {
        return CartItem::query()
            ->with('product')
            ->where(function ($query) use ($request) {
                if ($request->user()) {
                    $query->where('user_id', $request->user()->id);
                } else {
                    $query->where('session_id', $this->sessionId($request));
                }
            });
    }

    public function index(Request $request): Response
    {
        $cartItems = $this->cartQuery($request)
            ->get()
            ->filter(fn ($item) => $item->product !== null)
            ->values();

        $items = $cartItems->map(function ($item) {
            $price = (float) $item->product->price;
            $quantity = (int) $item->quantity;

            return [
                'id' => $item->id,
                'quantity' => $quantity,
                'product' => [
                    'id' => $item->product->id,
                    'name' => $item->product->name,
                    'slug' => $item->product->slug,
                    'price' => number_format($price, 2, '.', ''),
                    'stock' => (int) $item->product->stock,
                    'image_url' => $item->product->image_url,
                    'is_active' => (bool) $item->product->is_active,
                ],
                'total' => number_format($price * $quantity, 2, '.', ''),
            ];
        });

        $subtotal = $items->sum(fn ($item) => (float) $item['total']);
        $shipping = 0;
        $total = $subtotal + $shipping;

        return Inertia::render('Cart/Index', [
            'items' => $items,
            'subtotal' => number_format($subtotal, 2, '.', ''),
            'shipping' => number_format($shipping, 2, '.', ''),
            'total' => number_format($total, 2, '.', ''),
        ]);
    }

    public function store(Request $request, Product $product): RedirectResponse
    {
        abort_unless($product->is_active && $product->stock > 0, 404);

        $validated = $request->validate([
            'quantity' => ['nullable', 'integer', 'min:1'],
        ]);

        $quantity = (int) ($validated['quantity'] ?? 1);
        $quantity = max(1, $quantity);

        if ($quantity > $product->stock) {
            return back()->withErrors([
                'quantity' => 'Requested quantity is not available in stock.',
            ]);
        }

        $cartItem = CartItem::query()
            ->where('product_id', $product->id)
            ->where(function ($query) use ($request) {
                if ($request->user()) {
                    $query->where('user_id', $request->user()->id);
                } else {
                    $query->where('session_id', $this->sessionId($request));
                }
            })
            ->first();

        if ($cartItem) {
            $newQuantity = $cartItem->quantity + $quantity;

            if ($newQuantity > $product->stock) {
                return back()->withErrors([
                    'quantity' => 'You cannot add more than the available stock.',
                ]);
            }

            $cartItem->update([
                'quantity' => $newQuantity,
            ]);

            return redirect()->route('cart.index');
        }

        CartItem::create([
            'user_id' => $request->user()?->id,
            'session_id' => $request->user() ? null : $this->sessionId($request),
            'product_id' => $product->id,
            'quantity' => $quantity,
        ]);

        return redirect()->route('cart.index');
    }

    public function update(Request $request, CartItem $cartItem): RedirectResponse
    {
        $this->authorizeCartItem($request, $cartItem);

        $validated = $request->validate([
            'quantity' => ['required', 'integer', 'min:1'],
        ]);

        $cartItem->load('product');

        if (! $cartItem->product || ! $cartItem->product->is_active) {
            $cartItem->delete();

            return redirect()
                ->route('cart.index')
                ->withErrors([
                    'cart' => 'This product is no longer available.',
                ]);
        }

        if ($validated['quantity'] > $cartItem->product->stock) {
            return back()->withErrors([
                'quantity' => 'Requested quantity is not available in stock.',
            ]);
        }

        $cartItem->update([
            'quantity' => $validated['quantity'],
        ]);

        return redirect()->route('cart.index');
    }

    public function destroy(Request $request, CartItem $cartItem): RedirectResponse
    {
        $this->authorizeCartItem($request, $cartItem);

        $cartItem->delete();

        return redirect()->route('cart.index');
    }

    private function authorizeCartItem(Request $request, CartItem $cartItem): void
    {
        if ($request->user()) {
            abort_unless($cartItem->user_id === $request->user()->id, 403);

            return;
        }

        abort_unless($cartItem->session_id === $this->sessionId($request), 403);
    }
}