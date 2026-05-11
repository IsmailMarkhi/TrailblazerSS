<?php

namespace Database\Seeders;

use App\Models\Product;
use Illuminate\Database\Seeder;

class ProductSeeder extends Seeder
{
    public function run(): void
    {
        $products = [
            [
                'name' => 'Trailblazer Grip Socks',
                'slug' => 'trailblazer-grip-socks',
                'description' => 'Anti-slip football grip socks designed for better stability and comfort during training and matches.',
                'price' => 9.99,
                'compare_at_price' => 14.99,
                'stock' => 100,
                'supplier' => 'manual',
                'is_active' => true,
            ],
            [
                'name' => 'Sports Shoe Cleaning Kit',
                'slug' => 'sports-shoe-cleaning-kit',
                'description' => 'A compact cleaning kit for football boots, sneakers, and training shoes.',
                'price' => 14.99,
                'compare_at_price' => 19.99,
                'stock' => 100,
                'supplier' => 'manual',
                'is_active' => true,
            ],
            [
                'name' => 'Shoe Deodorizer Balls',
                'slug' => 'shoe-deodorizer-balls',
                'description' => 'Small deodorizer balls to reduce bad smell inside sports shoes and gym bags.',
                'price' => 7.99,
                'compare_at_price' => 11.99,
                'stock' => 100,
                'supplier' => 'manual',
                'is_active' => true,
            ],
        ];

        foreach ($products as $product) {
            Product::updateOrCreate(
                ['slug' => $product['slug']],
                $product
            );
        }
    }
}
