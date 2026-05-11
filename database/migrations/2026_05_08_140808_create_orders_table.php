<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
{
    Schema::create('orders', function (Blueprint $table) {
        $table->id();
        $table->string('order_number')->unique();
        $table->foreignId('user_id')->nullable()->constrained()->nullOnDelete();

        $table->string('customer_name');
        $table->string('customer_email');
        $table->string('customer_phone')->nullable();
        $table->text('shipping_address');

        $table->decimal('subtotal', 10, 2);
        $table->decimal('shipping_price', 10, 2)->default(0);
        $table->decimal('total', 10, 2);

        $table->string('payment_method')->default('manual');
        $table->string('payment_status')->default('pending');
        $table->string('order_status')->default('pending');

        $table->string('tracking_number')->nullable();
        $table->string('tracking_carrier')->nullable();

        $table->timestamps();

        $table->index(['order_number', 'customer_email']);
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('orders');
    }
};
