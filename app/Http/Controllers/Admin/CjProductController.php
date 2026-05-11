<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Services\CjDropshippingService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class CjProductController extends Controller
{
    public function index(Request $request, CjDropshippingService $cj): Response
    {
        $keyword = trim((string) $request->query('keyword', ''));

        $results = null;

        if ($keyword !== '') {
            $results = $cj->searchProducts($keyword);
        }

        return Inertia::render('Admin/CjProducts/Index', [
            'keyword' => $keyword,
            'results' => $results,
        ]);
    }

    public function import(Request $request, CjDropshippingService $cj): RedirectResponse
    {
        $validated = $request->validate([
            'cj_product_id' => ['required', 'string', 'max:120'],
            'name' => ['required', 'string', 'max:180'],
            'description' => ['nullable', 'string', 'max:3000'],
            'image_url' => ['nullable', 'url', 'max:1000'],
            'price' => ['required', 'numeric', 'min:0.01', 'max:99999'],
            'cost_price' => ['nullable', 'numeric', 'min:0', 'max:99999'],
            'stock' => ['nullable', 'integer', 'min:0', 'max:999999'],
        ]);

        Product::updateOrCreate(
            ['cj_product_id' => $validated['cj_product_id']],
            [
                'source' => 'cj',
                'cj_sku' => $request->input('cj_sku'),
                'cj_variant_id' => $request->input('cj_variant_id'),
                'name' => $validated['name'],
                'slug' => $this->uniqueSlug($validated['name']),
                'description' => $validated['description'] ?? null,
                'image_url' => $validated['image_url'] ?? null,
                'price' => $validated['price'],
                'cost_price' => $validated['cost_price'] ?? null,
                'stock' => $validated['stock'] ?? 0,
                'is_active' => true,
                'sync_enabled' => true,
                'last_synced_at' => now(),
            ]
        );

        return redirect()
            ->route('admin.products.index')
            ->with('success', 'CJ product imported successfully.');
    }

    private function uniqueSlug(string $name): string
    {
        $baseSlug = Str::slug($name);
        $slug = $baseSlug;
        $counter = 2;

        while (Product::where('slug', $slug)->exists()) {
            $slug = "{$baseSlug}-{$counter}";
            $counter++;
        }

        return $slug;
    }
}