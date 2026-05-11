import { Head, Link, useForm } from '@inertiajs/react';

export default function ForgotPassword({ status }) {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post('/forgot-password');
    };

    return (
        <>
            <Head title="Forgot Password - Trailblazer" />

            <main className="min-h-screen bg-zinc-950 text-white">
                <section className="mx-auto flex min-h-screen max-w-md items-center px-4 py-10 sm:px-6">
                    <div className="w-full rounded-[2rem] border border-zinc-800 bg-zinc-900/80 p-5 shadow-2xl sm:p-8">
                        <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">
                            Password recovery
                        </p>

                        <h1 className="mt-3 text-3xl font-black sm:text-4xl">
                            Get reset code
                        </h1>

                        <p className="mt-3 text-sm leading-6 text-zinc-400">
                            Enter your email. We will send you a 6-digit code to reset your password.
                        </p>

                        {status && (
                            <div className="mt-6 rounded-2xl border border-green-800 bg-green-950/40 p-4 text-sm text-green-300">
                                {status}
                            </div>
                        )}

                        <form onSubmit={submit} className="mt-8 space-y-5">
                            <div>
                                <label htmlFor="email" className="text-sm font-bold text-zinc-300">
                                    Email address
                                </label>

                                <input
                                    id="email"
                                    type="email"
                                    value={data.email}
                                    autoComplete="email"
                                    autoFocus
                                    onChange={(e) => setData('email', e.target.value)}
                                    className="mt-2 w-full rounded-2xl border border-zinc-800 bg-zinc-950 px-4 py-4 text-white outline-none placeholder:text-zinc-600 focus:border-white"
                                    placeholder="email@example.com"
                                />

                                {errors.email && (
                                    <p className="mt-2 text-sm text-red-400">{errors.email}</p>
                                )}
                            </div>

                            <button
                                type="submit"
                                disabled={processing}
                                className="w-full rounded-2xl bg-white px-6 py-4 font-black text-black hover:bg-zinc-200 disabled:opacity-60"
                            >
                                {processing ? 'Sending code...' : 'Send reset code'}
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