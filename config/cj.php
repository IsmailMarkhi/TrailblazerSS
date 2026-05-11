<?php

return [
    'base_url' => env('CJ_API_BASE_URL', 'https://developers.cjdropshipping.com/api2.0/v1'),
    'api_key' => env('CJ_API_KEY'),
    'default_margin_percent' => (float) env('CJ_DEFAULT_MARGIN_PERCENT', 40),
];
