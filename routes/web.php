<?php

use App\Http\Controllers\Admin\CjProductController;
use App\Http\Controllers\Admin\DashboardController as AdminDashboardController;
use App\Http\Controllers\Admin\OrderController as AdminOrderController;
use App\Http\Controllers\Admin\CjOrderController;
use App\Http\Controllers\Admin\ProductController as AdminProductController;
use App\Http\Controllers\CartController;
use App\Http\Controllers\CheckoutController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\PaypalCheckoutController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\StoreController;
use App\Http\Controllers\TrackingController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\GoogleAuthController;

Route::get('/', [StoreController::class, 'home'])->name('home');

Route::get('/shop', [StoreController::class, 'shop'])->name('shop.index');

Route::get('/products/{product:slug}', [StoreController::class, 'show'])
    ->name('products.show');

Route::get('/cart', [CartController::class, 'index'])
    ->name('cart.index');

Route::post('/cart/{product:slug}', [CartController::class, 'store'])
    ->name('cart.store');

Route::patch('/cart/items/{cartItem}', [CartController::class, 'update'])
    ->name('cart.update');

Route::delete('/cart/items/{cartItem}', [CartController::class, 'destroy'])
    ->name('cart.destroy');

Route::get('/track-order', [TrackingController::class, 'index'])
    ->name('tracking.index');

Route::post('/track-order', [TrackingController::class, 'show'])
    ->name('tracking.show');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/dashboard', [DashboardController::class, 'index'])
        ->name('dashboard');

    Route::get('/profile', [ProfileController::class, 'edit'])
        ->name('profile.edit');

    Route::patch('/profile', [ProfileController::class, 'update'])
        ->name('profile.update');

    Route::get('/checkout', [CheckoutController::class, 'index'])
        ->name('checkout.index');

    Route::post('/paypal/orders', [PaypalCheckoutController::class, 'createOrder'])
        ->name('paypal.orders.create');

    Route::post('/paypal/orders/{paypalOrderId}/capture', [PaypalCheckoutController::class, 'captureOrder'])
        ->name('paypal.orders.capture');




    Route::get('/orders/{order}', [OrderController::class, 'show'])
        ->name('orders.show');
});

Route::middleware(['auth', 'verified', 'admin'])
    ->prefix('admin')
    ->name('admin.')
    ->group(function () {
        Route::get('/', [AdminDashboardController::class, 'index'])
            ->name('dashboard');

        Route::get('/orders', [AdminOrderController::class, 'index'])
            ->name('orders.index');

        Route::get('/orders/{order}', [AdminOrderController::class, 'show'])
            ->name('orders.show');

        Route::patch('/orders/{order}', [AdminOrderController::class, 'update'])
            ->name('orders.update');

        Route::get('/products', [AdminProductController::class, 'index'])
            ->name('products.index');

        Route::get('/products/create', [AdminProductController::class, 'create'])
            ->name('products.create');

        Route::post('/products', [AdminProductController::class, 'store'])
            ->name('products.store');

        Route::get('/products/{product}/edit', [AdminProductController::class, 'edit'])
            ->name('products.edit');

        Route::patch('/products/{product}', [AdminProductController::class, 'update'])
            ->name('products.update');

        Route::delete('/products/{product}', [AdminProductController::class, 'destroy'])
            ->name('products.destroy');

        Route::get('/cj-products', [CjProductController::class, 'index'])
            ->name('cj-products.index');

        Route::post('/cj-products/import', [CjProductController::class, 'import'])
            ->name('cj-products.import');
    });

require __DIR__.'/auth.php';


    Route::post('/admin/orders/{order}/send-to-cj', [CjOrderController::class, 'send'])
        ->name('admin.orders.send-to-cj');


Route::get('/auth/google', [GoogleAuthController::class, 'redirect'])->name('google.redirect');
Route::get('/auth/google/callback', [GoogleAuthController::class, 'callback'])->name('google.callback');
