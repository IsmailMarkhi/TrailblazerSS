<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Inertia\Inertia;
use Inertia\Response;

class StoreController extends Controller
{
    public function home(): Response
    {
        $featuredProducts = Product::query()
            ->where('is_active', true)
            ->where('stock', '>', 0)
            ->latest()
            ->take(6)
            ->get();

        return Inertia::render('Home', [
            'featuredProducts' => $featuredProducts,
        ]);
    }

    public function shop(): Response
    {
        $products = Product::query()
            ->where('is_active', true)
            ->where('stock', '>', 0)
            ->latest()
            ->get();

        return Inertia::render('Shop/Index', [
            'products' => $products,
        ]);
    }

    public function show(Product $product): Response
    {
        abort_unless($product->is_active && $product->stock > 0, 404);

        return Inertia::render('Shop/Show', [
            'product' => $product,
        ]);
    }
}