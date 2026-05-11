<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('products', function (Blueprint $table) {
            if (! Schema::hasColumn('products', 'source')) {
                $table->string('source')->default('manual')->after('id');
            }

            if (! Schema::hasColumn('products', 'cj_product_id')) {
                $table->string('cj_product_id')->nullable()->unique()->after('source');
            }

            if (! Schema::hasColumn('products', 'cj_sku')) {
                $table->string('cj_sku')->nullable()->index()->after('cj_product_id');
            }

            if (! Schema::hasColumn('products', 'cj_variant_id')) {
                $table->string('cj_variant_id')->nullable()->index()->after('cj_sku');
            }

            if (! Schema::hasColumn('products', 'cost_price')) {
                $table->decimal('cost_price', 10, 2)->nullable()->after('price');
            }

            if (! Schema::hasColumn('products', 'compare_at_price')) {
                $table->decimal('compare_at_price', 10, 2)->nullable()->after('cost_price');
            }

            if (! Schema::hasColumn('products', 'sync_enabled')) {
                $table->boolean('sync_enabled')->default(true)->after('is_active');
            }

            if (! Schema::hasColumn('products', 'last_synced_at')) {
                $table->timestamp('last_synced_at')->nullable()->after('sync_enabled');
            }
        });
    }

    public function down(): void
    {
        Schema::table('products', function (Blueprint $table) {
            foreach ([
                'last_synced_at',
                'sync_enabled',
                'compare_at_price',
                'cost_price',
                'cj_variant_id',
                'cj_sku',
                'cj_product_id',
                'source',
            ] as $column) {
                if (Schema::hasColumn('products', $column)) {
                    $table->dropColumn($column);
                }
            }
        });
    }
};