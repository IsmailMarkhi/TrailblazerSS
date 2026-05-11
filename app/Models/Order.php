<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Order extends Model
{
    protected $fillable = [
        'order_number',
        'user_id',
        'customer_name',
        'customer_email',
        'customer_phone',
        'shipping_address',
        'subtotal',
        'shipping_price',
        'total',
        'payment_method',
        'payment_provider',
        'payment_reference',
        'payment_session_id',
        'payment_status',
        'paid_at',
        'order_status',
        'tracking_number',
        'tracking_carrier',
    ];

    protected $casts = [
        'subtotal' => 'decimal:2',
        'shipping_price' => 'decimal:2',
        'total' => 'decimal:2',
        'paid_at' => 'datetime',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function items(): HasMany
    {
        return $this->hasMany(OrderItem::class);
    }
}
