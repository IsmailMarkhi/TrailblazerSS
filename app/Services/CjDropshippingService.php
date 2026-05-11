<?php

namespace App\Services;

use Illuminate\Http\Client\PendingRequest;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;

class CjDropshippingService
{
    private function baseUrl(): string
    {
        return rtrim((string) config('cj.base_url'), '/');
    }

    private function getAccessToken(bool $forceRefresh = false): ?string
    {
        if (! $forceRefresh && Cache::has('cj_access_token')) {
            return Cache::get('cj_access_token');
        }

        $apiKey = config('cj.api_key');

        if (! $apiKey) {
            return null;
        }

        $response = Http::baseUrl($this->baseUrl())
            ->acceptJson()
            ->asJson()
            ->timeout(30)
            ->post('/authentication/getAccessToken', [
                'apiKey' => $apiKey,
            ]);

        $json = $response->json();

        if (! $response->successful() || data_get($json, 'success') !== true) {
            Cache::forget('cj_access_token');

            return null;
        }

        $token = data_get($json, 'data.accessToken');

        if (! $token) {
            return null;
        }

        Cache::put('cj_access_token', $token, now()->addDays(14));

        return $token;
    }

    private function client(bool $forceRefresh = false): PendingRequest
    {
        $token = $this->getAccessToken($forceRefresh);

        return Http::baseUrl($this->baseUrl())
            ->acceptJson()
            ->withHeaders([
                'CJ-Access-Token' => $token,
            ])
            ->timeout(30);
    }

    public function searchProducts(string $keyword, int $page = 1, int $size = 20): array
    {
        $response = $this->client()->get('/product/listV2', [
            'page' => max(1, $page),
            'size' => min(max(1, $size), 100),
            'keyWord' => $keyword,
        ]);

        $json = $response->json();

        if ($this->tokenFailed($response->status(), $json)) {
            Cache::forget('cj_access_token');

            $response = $this->client(true)->get('/product/listV2', [
                'page' => max(1, $page),
                'size' => min(max(1, $size), 100),
                'keyWord' => $keyword,
            ]);

            $json = $response->json();
        }

        if (! $response->successful() || data_get($json, 'success') === false || data_get($json, 'result') === false) {
            return [
                'success' => false,
                'message' => data_get($json, 'message', 'CJ API request failed.'),
                'status' => $response->status(),
                'data' => [],
                'raw' => $json,
            ];
        }

        return [
            'success' => true,
            'message' => data_get($json, 'message', 'Products loaded.'),
            'status' => $response->status(),
            'data' => $json,
        ];
    }

    public function queryProduct(string $productId): array
    {
        $response = $this->client()->get('/product/query', [
            'pid' => $productId,
        ]);

        $json = $response->json();

        if ($this->tokenFailed($response->status(), $json)) {
            Cache::forget('cj_access_token');

            $response = $this->client(true)->get('/product/query', [
                'pid' => $productId,
            ]);

            $json = $response->json();
        }

        if (! $response->successful() || data_get($json, 'success') === false || data_get($json, 'result') === false) {
            return [
                'success' => false,
                'message' => data_get($json, 'message', 'CJ product query failed.'),
                'status' => $response->status(),
                'data' => null,
                'raw' => $json,
            ];
        }

        return [
            'success' => true,
            'message' => data_get($json, 'message', 'Product loaded.'),
            'status' => $response->status(),
            'data' => $json,
        ];
    }

    public function queryVariants(string $productId): array
    {
        $response = $this->client()->get('/product/variant/query', [
            'pid' => $productId,
        ]);

        $json = $response->json();

        if ($this->tokenFailed($response->status(), $json)) {
            Cache::forget('cj_access_token');

            $response = $this->client(true)->get('/product/variant/query', [
                'pid' => $productId,
            ]);

            $json = $response->json();
        }

        if (! $response->successful() || data_get($json, 'success') === false || data_get($json, 'result') === false) {
            return [
                'success' => false,
                'message' => data_get($json, 'message', 'CJ variants query failed.'),
                'status' => $response->status(),
                'data' => [],
                'raw' => $json,
            ];
        }

        return [
            'success' => true,
            'message' => data_get($json, 'message', 'Variants loaded.'),
            'status' => $response->status(),
            'data' => $json,
        ];
    }

    private function tokenFailed(int $status, ?array $json): bool
    {
        return $status === 401
            || data_get($json, 'code') === 160001
            || str_contains(strtolower((string) data_get($json, 'message')), 'access token');
    }
}
