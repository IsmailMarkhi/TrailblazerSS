import { Head, Link, useForm } from '@inertiajs/react';
import { Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';

export default function ResetPassword({ email = '', status }) {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm({
        email,
        code: '',
        password: '',
        password_confirmation: '',
    });

    const submit = (e) => {
        e.preventDefault();

        post('/reset-password', {
            preserveScroll: true,
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <>
            <Head title="Reset Password - Trailblazer" />

            <main className="min-h-screen bg-zinc-950 text-white">
                <section className="mx-auto flex min-h-screen max-w-md items-center px-4 py-10 sm:px-6">
                    <div className="w-full rounded-[2rem] border border-zinc-800 bg-zinc-900/80 p-5 shadow-2xl sm:p-8">
                        <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">
                            Password reset
                        </p>

                        <h1 className="mt-3 text-3xl font-black sm:text-4xl">
                            Enter your code
                        </h1>

                        <p className="mt-3 text-sm leading-6 text-zinc-400">
                            Use the 6-digit code sent to your email and create a new password.
                        </p>

                        {status && (
                            <div className="mt-6 rounded-2xl border border-green-800 bg-green-950/40 p-4 text-sm text-green-300">
                                {status}
                            </div>
                        )}

                        <form onSubmit={submit} className="mt-8 space-y-5">
                            <div>
                                <label className="text-sm font-bold text-zinc-300">
                                    Email address
                                </label>

                                <input
                                    type="email"
                                    value={data.email}
                                    onChange={(e) => setData('email', e.target.value)}
                                    className="mt-2 w-full rounded-2xl border border-zinc-800 bg-zinc-950 px-4 py-4 text-white outline-none placeholder:text-zinc-600 focus:border-white"
                                    placeholder="email@example.com"
                                />

                                {errors.email && (
                                    <p className="mt-2 text-sm text-red-400">{errors.email}</p>
                                )}
                            </div>

                            <div>
                                <label className="text-sm font-bold text-zinc-300">
                                    Reset code
                                </label>

                                <input
                                    type="text"
                                    inputMode="numeric"
                                    maxLength="6"
                                    value={data.code}
                                    onChange={(e) => setData('code', e.target.value.replace(/\D/g, '').slice(0, 6))}
                                    className="mt-2 w-full rounded-2xl border border-zinc-800 bg-zinc-950 px-4 py-4 text-white outline-none placeholder:text-zinc-600 focus:border-white"
                                    placeholder="123456"
                                />

                                {errors.code && (
                                    <p className="mt-2 text-sm text-red-400">{errors.code}</p>
                                )}
                            </div>

                            <div>
                                <label className="text-sm font-bold text-zinc-300">
                                    New password
                                </label>

                                <div className="relative mt-2">
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        value={data.password}
                                        onChange={(e) => setData('password', e.target.value)}
                                        className="w-full rounded-2xl border border-zinc-800 bg-zinc-950 px-4 py-4 pr-12 text-white outline-none placeholder:text-zinc-600 focus:border-white"
                                        placeholder="••••••••"
                                    />

                                    <button
                                        type="button"
                                        onClick={() => setShowPassword((value) => !value)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white"
                                    >
                                        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                    </button>
                                </div>

                                {errors.password && (
                                    <p className="mt-2 text-sm text-red-400">{errors.password}</p>
                                )}
                            </div>

                            <div>
                                <label className="text-sm font-bold text-zinc-300">
                                    Confirm password
                                </label>

                                <div className="relative mt-2">
                                    <input
                                        type={showConfirm ? 'text' : 'password'}
                                        value={data.password_confirmation}
                                        onChange={(e) => setData('password_confirmation', e.target.value)}
                                        className="w-full rounded-2xl border border-zinc-800 bg-zinc-950 px-4 py-4 pr-12 text-white outline-none placeholder:text-zinc-600 focus:border-white"
                                        placeholder="••••••••"
                                    />

                                    <button
                                        type="button"
                                        onClick={() => setShowConfirm((value) => !value)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white"
                                    >
                                        {showConfirm ? <EyeOff size={20} /> : <Eye size={20} />}
                                    </button>
                                </div>

                                {errors.password_confirmation && (
                                    <p className="mt-2 text-sm text-red-400">{errors.password_confirmation}</p>
                                )}
                            </div>

                            <button
                                type="submit"
                                disabled={processing}
                                className="w-full rounded-2xl bg-white px-6 py-4 font-black text-black hover:bg-zinc-200 disabled:opacity-60"
                            >
                                {processing ? 'Resetting...' : 'Reset password'}
                            </button>
                        </form>

                        <Link href="/login" className="mt-6 block text-center text-sm text-zinc-500 hover:text-white">
                            ← Back to login
                        </Link>
                    </div>
                </section>
            </main>
        </>
    );
}