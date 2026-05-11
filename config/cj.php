<?php

return [
    'base_url' => env('CJ_API_BASE_URL', 'https://developers.cjdropshipping.com/api2.0/v1'),
    'access_token' => env('CJ_ACCESS_TOKEN'),
    'platform_token' => env('CJ_PLATFORM_TOKEN', ''),
    'auto_fulfill' => env('CJ_AUTO_FULFILL', false),
    'pay_type' => (int) env('CJ_PAY_TYPE', 3),
];
