import { Head, Link, useForm } from '@inertiajs/react';
import { Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';

export default function Login({ status, canResetPassword }) {
    const [showPassword, setShowPassword] = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm({
        login: '',
        password: '',
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();

        post('/login', {
            preserveScroll: true,
            onFinish: () => reset('password'),
        });
    };

    return (
        <>
            <Head title="Login - Trailblazer Sports Shoes" />

            <main className="min-h-screen overflow-hidden bg-zinc-950 text-white">
                <section className="mx-auto grid min-h-screen max-w-7xl items-center gap-10 px-4 py-8 sm:px-6 lg:grid-cols-2 lg:px-8">
                    <div className="hidden lg:block">
                        <Link href="/shop" className="inline-flex rounded-full border border-zinc-800 px-4 py-2 text-sm font-semibold text-zinc-400 hover:border-white hover:text-white">
                            ← Back to shop
                        </Link>

                        <p className="mt-10 text-sm uppercase tracking-[0.35em] text-zinc-500">
                            Trailblazer Sports Shoes
                        </p>

                        <h1 className="mt-6 max-w-xl text-5xl font-black leading-tight xl:text-6xl">
                            Access your sports gear account.
                        </h1>

                        <p className="mt-6 max-w-lg text-base leading-8 text-zinc-400 xl:text-lg">
                            Log in to manage your cart, checkout faster, and track your orders.
                        </p>

                        <div className="mt-10 grid max-w-xl gap-4 sm:grid-cols-3">
                            {['Secure login', 'Fast checkout', 'Order tracking'].map((item, index) => (
                                <div key={item} className="rounded-3xl border border-zinc-800 bg-zinc-900/70 p-5">
                                    <p className="text-2xl font-black">0{index + 1}</p>
                                    <p className="mt-2 text-sm text-zinc-400">{item}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="mx-auto w-full max-w-md">
                        <div className="mb-8 text-center lg:hidden">
                            <Link href="/shop" className="mb-8 inline-flex rounded-full border border-zinc-800 px-4 py-2 text-sm font-semibold text-zinc-400 hover:border-white hover:text-white">
                                ← Back to shop
                            </Link>

                            <p className="text-xs uppercase tracking-[0.35em] text-zinc-500 sm:text-sm">
                                Trailblazer
                            </p>

                            <h1 className="mt-4 text-4xl font-black sm:text-5xl">
                                Login
                            </h1>
                        </div>

                        <div className="rounded-[2rem] border border-zinc-800 bg-zinc-900/80 p-5 shadow-2xl sm:p-8">
                            <p className="text-xs uppercase tracking-[0.3em] text-zinc-500 sm:text-sm">
                                Account access
                            </p>

                            <h2 className="mt-3 text-3xl font-black sm:text-4xl">
                                Log in
                            </h2>

                            <p className="mt-3 text-sm leading-6 text-zinc-400">
                                Use your email address or phone number.
                            </p>

                            {status && (
                                <div className="mt-6 rounded-2xl border border-green-800 bg-green-950/40 p-4 text-sm text-green-300">
                                    {status}
                                </div>
                            )}

                            <form onSubmit={submit} className="mt-8 space-y-5">
                                <div>
                                    <label htmlFor="login" className="text-sm font-bold text-zinc-300">
                                        Email or phone number
                                    </label>

                                    <input
                                        id="login"
                                        type="text"
                                        name="login"
                                        value={data.login}
                                        autoComplete="username"
                                        autoFocus
                                        onChange={(e) => setData('login', e.target.value)}
                                        className="mt-2 w-full rounded-2xl border border-zinc-800 bg-zinc-950 px-4 py-4 text-white outline-none placeholder:text-zinc-600 focus:border-white"
                                        placeholder="email@example.com or +212..."
                                    />

                                    {errors.login && (
                                        <p className="mt-2 text-sm text-red-400">{errors.login}</p>
                                    )}
                                </div>

                                <div>
                                    <label htmlFor="password" className="text-sm font-bold text-zinc-300">
                                        Password
                                    </label>

                                    <div className="relative mt-2">
                                        <input
                                            id="password"
                                            type={showPassword ? 'text' : 'password'}
                                            name="password"
                                            value={data.password}
                                            autoComplete="current-password"
                                            onChange={(e) => setData('password', e.target.value)}
                                            className="w-full rounded-2xl border border-zinc-800 bg-zinc-950 px-4 py-4 pr-12 text-white outline-none placeholder:text-zinc-600 focus:border-white"
                                            placeholder="••••••••"
                                        />

                                        <button
                                            type="button"
                                            onClick={() => setShowPassword((value) => !value)}
                                            className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white"
                                            aria-label={showPassword ? 'Hide password' : 'Show password'}
                                        >
                                            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                        </button>
                                    </div>

                                    {errors.password && (
                                        <p className="mt-2 text-sm text-red-400">{errors.password}</p>
                                    )}
                                </div>

                                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                                    <label className="flex items-center gap-3 text-sm text-zinc-400">
    <input
        type="checkbox"
        name="remember"
        checked={data.remember}
        onChange={(e) => setData('remember', e.target.checked)}
        className="h-4 w-4 rounded border-zinc-700 bg-zinc-950"
    />
    Remember me
</label>

                                    {canResetPassword && (
                                        <Link href="/forgot-password" className="text-sm font-semibold text-zinc-300 underline underline-offset-4 hover:text-white">
                                            Forgot password?
                                        </Link>
                                    )}
                                </div>

                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="w-full rounded-2xl bg-white px-6 py-4 font-black text-black hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    {processing ? 'Logging in...' : 'Log in'}
                                </button>
                            </form>
                        <a
                            href="/auth/google"
                            className="mt-4 flex w-full items-center justify-center rounded-2xl border border-zinc-700 bg-white px-6 py-3 font-black text-black hover:bg-zinc-200"
                        >
                            Continue with Google
                        </a>


                            <div className="mt-6 text-center text-sm text-zinc-400">
                                Don&apos;t have an account?{' '}
                                <Link href="/register" className="font-bold text-white underline underline-offset-4">
                                    Create one
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </>
    );
}