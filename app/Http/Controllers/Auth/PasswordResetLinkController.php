<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class PasswordResetLinkController extends Controller
{
    public function create(): Response
    {
        return Inertia::render('Auth/ForgotPassword', [
            'status' => session('status'),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $request->validate([
            'email' => ['required', 'email', 'max:255'],
        ]);

        $email = strtolower(trim($request->email));
        $key = 'password-reset:' . $email . '|' . $request->ip();

        if (RateLimiter::tooManyAttempts($key, 5)) {
            return back()->withErrors([
                'email' => 'Too many attempts. Please try again later.',
            ]);
        }

        RateLimiter::hit($key, 300);

        $user = User::where('email', $email)->first();

        if (! $user) {
            return back()->with('status', 'If this email exists, a reset code has been sent.');
        }

        $code = (string) random_int(100000, 999999);

        DB::table('password_reset_tokens')->updateOrInsert(
            ['email' => $email],
            [
                'token' => Hash::make($code),
                'created_at' => now(),
            ]
        );

        Mail::raw(
            "Your Trailblazer password reset code is: {$code}\n\nThis code expires in 15 minutes.",
            function ($message) use ($email) {
                $message->to($email)
                    ->subject('Trailblazer Password Reset Code');
            }
        );

        return redirect()
            ->route('password.reset', ['email' => $email])
            ->with('status', 'We sent a 6-digit reset code to your email.');
    }
}