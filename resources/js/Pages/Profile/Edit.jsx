import { Head, Link, useForm } from '@inertiajs/react';
import StoreNavbar from '@/Components/StoreNavbar';

export default function Edit({ user }) {
    const { data, setData, patch, processing, errors, recentlySuccessful } = useForm({
        name: user?.name || '',
        phone: user?.phone || '',
        avatar_url: user?.avatar_url || '',
        country: user?.country || '',
        city: user?.city || '',
        shipping_address: user?.shipping_address || '',
    });

    const submit = (e) => {
        e.preventDefault();

        patch('/profile', {
            preserveScroll: true,
        });
    };

    return (
        <>
            <Head title="Profile settings - Trailblazer" />

            <main className="min-h-screen bg-zinc-950 text-white">
                <StoreNavbar />

                <section className="mx-auto max-w-4xl px-4 py-10 pt-28 sm:px-6 lg:px-8">
                    <Link
                        href="/dashboard"
                        className="text-sm font-semibold text-zinc-400 hover:text-white"
                    >
                        ← Back to dashboard
                    </Link>

                    <div className="mt-8">
                        <p className="text-xs uppercase tracking-[0.35em] text-zinc-500">
                            Account profile
                        </p>

                        <h1 className="mt-4 text-4xl font-black sm:text-5xl">
                            Profile settings
                        </h1>

                        <p className="mt-4 max-w-2xl text-zinc-400">
                            Manage your account information, avatar, phone number, and delivery details.
                        </p>
                    </div>

                    <form
                        onSubmit={submit}
                        className="mt-10 rounded-3xl border border-zinc-800 bg-zinc-900 p-5 sm:p-8"
                    >
                        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
                            <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-full border border-zinc-700 bg-zinc-950">
                                {data.avatar_url ? (
                                    <img
                                        src={data.avatar_url}
                                        alt={data.name}
                                        className="h-full w-full object-cover"
                                    />
                                ) : (
                                    <span className="text-3xl font-black">
                                        {data.name?.charAt(0)?.toUpperCase() || 'U'}
                                    </span>
                                )}
                            </div>

                            <div>
                                <h2 className="text-2xl font-black">
                                    {data.name || 'User account'}
                                </h2>

                                <p className="mt-2 break-all text-zinc-400">
                                    {user?.email}
                                </p>

                                <p className="mt-2 text-sm text-emerald-400">
                                    {user?.email_verified_at ? 'Verified account' : 'Email not verified'}
                                </p>
                            </div>
                        </div>

                        <div className="mt-8 grid gap-5 md:grid-cols-2">
                            <Field
                                label="Full name"
                                value={data.name}
                                onChange={(value) => setData('name', value)}
                                error={errors.name}
                            />

                            <Field
                                label="Phone"
                                value={data.phone}
                                onChange={(value) => setData('phone', value)}
                                error={errors.phone}
                                placeholder="+212600000000"
                            />

                            <Field
                                label="Avatar URL"
                                value={data.avatar_url}
                                onChange={(value) => setData('avatar_url', value)}
                                error={errors.avatar_url}
                                placeholder="https://..."
                            />

                            <Field
                                label="Country"
                                value={data.country}
                                onChange={(value) => setData('country', value)}
                                error={errors.country}
                                placeholder="Morocco"
                            />

                            <Field
                                label="City"
                                value={data.city}
                                onChange={(value) => setData('city', value)}
                                error={errors.city}
                                placeholder="Rabat"
                            />

                            <div className="md:col-span-2">
                                <label className="text-sm font-bold text-zinc-300">
                                    Shipping address
                                </label>

                                <textarea
                                    rows="4"
                                    value={data.shipping_address}
                                    onChange={(e) => setData('shipping_address', e.target.value)}
                                    className="mt-2 w-full rounded-2xl border border-zinc-800 bg-zinc-950 px-4 py-4 text-white outline-none placeholder:text-zinc-600 focus:border-white"
                                    placeholder="Your full delivery address..."
                                />

                                {errors.shipping_address && (
                                    <p className="mt-2 text-sm text-red-400">
                                        {errors.shipping_address}
                                    </p>
                                )}
                            </div>
                        </div>

                        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                            <button
                                type="submit"
                                disabled={processing}
                                className="rounded-2xl bg-white px-8 py-4 font-black text-black hover:bg-zinc-200 disabled:opacity-60"
                            >
                                {processing ? 'Saving...' : 'Save profile'}
                            </button>

                            {recentlySuccessful && (
                                <p className="text-sm font-semibold text-emerald-400">
                                    Profile updated successfully.
                                </p>
                            )}
                        </div>
                    </form>
                </section>
            </main>
        </>
    );
}

function Field({ label, value, onChange, error, placeholder = '' }) {
    return (
        <div>
            <label className="text-sm font-bold text-zinc-300">
                {label}
            </label>

            <input
                type="text"
                value={value ?? ''}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                className="mt-2 w-full rounded-2xl border border-zinc-800 bg-zinc-950 px-4 py-4 text-white outline-none placeholder:text-zinc-600 focus:border-white"
            />

            {error && (
                <p className="mt-2 text-sm text-red-400">
                    {error}
                </p>
            )}
        </div>
    );
}
