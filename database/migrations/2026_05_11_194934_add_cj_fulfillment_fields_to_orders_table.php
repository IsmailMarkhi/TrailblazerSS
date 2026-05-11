<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('orders', function (Blueprint $table) {
            if (! Schema::hasColumn('orders', 'cj_order_id')) {
                $table->string('cj_order_id')->nullable()->after('tracking_carrier');
            }

            if (! Schema::hasColumn('orders', 'cj_status')) {
                $table->string('cj_status')->nullable()->after('cj_order_id');
            }

            if (! Schema::hasColumn('orders', 'cj_pay_url')) {
                $table->text('cj_pay_url')->nullable()->after('cj_status');
            }

            if (! Schema::hasColumn('orders', 'cj_error')) {
                $table->text('cj_error')->nullable()->after('cj_pay_url');
            }

            if (! Schema::hasColumn('orders', 'cj_sent_at')) {
                $table->timestamp('cj_sent_at')->nullable()->after('cj_error');
            }
        });
    }

    public function down(): void
    {
        Schema::table('orders', function (Blueprint $table) {
            $table->dropColumn([
                'cj_order_id',
                'cj_status',
                'cj_pay_url',
                'cj_error',
                'cj_sent_at',
            ]);
        });
    }
};
