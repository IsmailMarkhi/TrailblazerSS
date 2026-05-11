<?php

return [
    'store_payment_name' => env('STORE_PAYMENT_NAME', 'Trailblazer Store'),
    'paypal_payment_link' => env('PAYPAL_PAYMENT_LINK'),
    'enable_stripe' => env('ENABLE_STRIPE', false),
    'enable_bank_transfer' => env('ENABLE_BANK_TRANSFER', false),
    'enable_cash_on_delivery' => env('ENABLE_CASH_ON_DELIVERY', false),
    'ads_enabled' => env('ADS_ENABLED', true),
];
