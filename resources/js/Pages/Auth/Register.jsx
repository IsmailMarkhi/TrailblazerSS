import { Head, Link, useForm } from '@inertiajs/react';

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        phone: '',
        password: '',
        password_confirmation: '',
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('register'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <>
            <Head title="Register - Trailblazer Sports Shoes" />

            <main className="min-h-screen bg-zinc-950 text-white">
                <section className="mx-auto grid min-h-screen max-w-7xl items-center gap-12 px-6 py-12 lg:grid-cols-2">
                    <div className="hidden lg:block">
                        <p className="text-sm uppercase tracking-[0.35em] text-zinc-500">
                            Trailblazer Sports Shoes
                        </p>

                        <h1 className="mt-6 max-w-xl text-6xl font-black leading-tight">
                            Create your sports gear account.
                        </h1>

                        <p className="mt-6 max-w-lg text-lg text-zinc-400">
                            Register to checkout faster, track your orders, and receive updates about your sports shoe accessories.
                        </p>

                        <div className="mt-10 rounded-[2rem] border border-zinc-800 bg-zinc-900 p-6">
                            <p className="text-sm uppercase tracking-[0.25em] text-zinc-500">
                                Account benefits
                            </p>

                            <div className="mt-5 space-y-4 text-zinc-300">
                                <p>✓ Faster checkout</p>
                                <p>✓ Email verification for safer orders</p>
                                <p>✓ Order tracking and status updates</p>
                            </div>
                        </div>
                    </div>

                    <div className="mx-auto w-full max-w-md">
                        <div className="rounded-[2rem] border border-zinc-800 bg-zinc-900/80 p-8 shadow-2xl">
                            <div>
                                <p className="text-sm uppercase tracking-[0.3em] text-zinc-500">
                                    New account
                                </p>

                                <h2 className="mt-3 text-3xl font-black">
                                    Register
                                </h2>

                                <p className="mt-2 text-sm text-zinc-400">
                                    Create your account with email and phone.
                                </p>
                            </div>

                            <form onSubmit={submit} className="mt-8 space-y-5">
                                <div>
                                    <label htmlFor="name" className="text-sm font-bold text-zinc-300">
                                        Full name
                                    </label>

                                    <input
                                        id="name"
                                        type="text"
                                        name="name"
                                        value={data.name}
                                        autoComplete="name"
                                        autoFocus
                                        onChange={(e) => setData('name', e.target.value)}
                                        className="mt-2 w-full rounded-2xl border border-zinc-800 bg-zinc-950 px-4 py-4 text-white outline-none transition focus:border-white"
                                        placeholder="Ismail Markhi"
                                    />

                                    {errors.name && (
                                        <p className="mt-2 text-sm text-red-400">
                                            {errors.name}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label htmlFor="email" className="text-sm font-bold text-zinc-300">
                                        Email
                                    </label>

                                    <input
                                        id="email"
                                        type="email"
                                        name="email"
                                        value={data.email}
                                        autoComplete="username"
                                        onChange={(e) => setData('email', e.target.value)}
                                        className="mt-2 w-full rounded-2xl border border-zinc-800 bg-zinc-950 px-4 py-4 text-white outline-none transition focus:border-white"
                                        placeholder="email@example.com"
                                    />

                                    {errors.email && (
                                        <p className="mt-2 text-sm text-red-400">
                                            {errors.email}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label htmlFor="phone" className="text-sm font-bold text-zinc-300">
                                        Phone number
                                    </label>

                                    <input
                                        id="phone"
                                        type="text"
                                        name="phone"
                                        value={data.phone}
                                        autoComplete="tel"
                                        onChange={(e) => setData('phone', e.target.value)}
                                        className="mt-2 w-full rounded-2xl border border-zinc-800 bg-zinc-950 px-4 py-4 text-white outline-none transition focus:border-white"
                                        placeholder="+212600000000"
                                    />

                                    {errors.phone && (
                                        <p className="mt-2 text-sm text-red-400">
                                            {errors.phone}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label htmlFor="password" className="text-sm font-bold text-zinc-300">
                                        Password
                                    </label>

                                    <input
                                        id="password"
                                        type="password"
                                        name="password"
                                        value={data.password}
                                        autoComplete="new-password"
                                        onChange={(e) => setData('password', e.target.value)}
                                        className="mt-2 w-full rounded-2xl border border-zinc-800 bg-zinc-950 px-4 py-4 text-white outline-none transition focus:border-white"
                                        placeholder="••••••••"
                                    />

                                    {errors.password && (
                                        <p className="mt-2 text-sm text-red-400">
                                            {errors.password}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label htmlFor="password_confirmation" className="text-sm font-bold text-zinc-300">
                                        Confirm password
                                    </label>

                                    <input
                                        id="password_confirmation"
                                        type="password"
                                        name="password_confirmation"
                                        value={data.password_confirmation}
                                        autoComplete="new-password"
                                        onChange={(e) => setData('password_confirmation', e.target.value)}
                                        className="mt-2 w-full rounded-2xl border border-zinc-800 bg-zinc-950 px-4 py-4 text-white outline-none transition focus:border-white"
                                        placeholder="••••••••"
                                    />

                                    {errors.password_confirmation && (
                                        <p className="mt-2 text-sm text-red-400">
                                            {errors.password_confirmation}
                                        </p>
                                    )}
                                </div>

                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="w-full rounded-2xl bg-white px-6 py-4 font-black text-black transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    {processing ? 'Creating account...' : 'Create account'}
                                </button>
                            </form>

                            <div className="mt-6 text-center text-sm text-zinc-400">
                                Already registered?{' '}
                                <Link
                                    href={route('login')}
                                    className="font-bold text-white underline"
                                >
                                    Log in
                                </Link>
                            </div>

                            <Link
                                href="/shop"
                                className="mt-6 block text-center text-sm text-zinc-500 hover:text-white"
                            >
                                ← Back to shop
                            </Link>
                        </div>
                    </div>
                </section>
            </main>
        </>
    );
}