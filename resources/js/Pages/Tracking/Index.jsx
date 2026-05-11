import { Head, Link, useForm } from '@inertiajs/react';
import StoreNavbar from '@/Components/StoreNavbar';

export default function Index({ order = null, searched = false }) {
    const { data, setData, post, processing, errors } = useForm({
        order_number: '',
        email: '',
    });

    const submit = (e) => {
        e.preventDefault();

        post('/track-order', {
            preserveScroll: true,
        });
    };

    return (
        <>
            <Head title="Track order - Trailblazer Sports Shoes" />

            <main className="min-h-screen bg-zinc-950 text-white">
                <StoreNavbar />

                <section className="mx-auto max-w-5xl px-4 py-10 pt-28 sm:px-6 lg:px-8">
                    <Link
                        href="/"
                        className="text-sm font-semibold text-zinc-400 hover:text-white"
                    >
                        ← Back to home
                    </Link>

                    <div className="mt-8">
                        <p className="text-xs uppercase tracking-[0.35em] text-zinc-500">
                            Order tracking
                        </p>

                        <h1 className="mt-4 text-4xl font-black sm:text-5xl">
                            Track your order
                        </h1>

                        <p className="mt-4 max-w-2xl text-zinc-400">
                            Enter your order number and email address to check payment, order status, carrier, and tracking number.
                        </p>
                    </div>

                    <form
                        onSubmit={submit}
                        className="mt-10 rounded-3xl border border-zinc-800 bg-zinc-900 p-5 sm:p-8"
                    >
                        <div className="grid gap-5 md:grid-cols-2">
                            <Field
                                label="Order number"
                                value={data.order_number}
                                onChange={(value) => setData('order_number', value)}
                                error={errors.order_number}
                                placeholder="TB-20260509-XXXXXX"
                            />

                            <Field
                                label="Email address"
                                value={data.email}
                                onChange={(value) => setData('email', value)}
                                error={errors.email}
                                placeholder="you@example.com"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={processing}
                            className="mt-6 w-full rounded-2xl bg-white px-6 py-4 font-black text-black hover:bg-zinc-200 disabled:opacity-60"
                        >
                            {processing ? 'Checking...' : 'Track order'}
                        </button>
                    </form>

                    {searched && !order && (
                        <div className="mt-8 rounded-3xl border border-red-900 bg-red-950/30 p-6 text-red-300">
                            <h2 className="text-xl font-black">
                                Order not found
                            </h2>

                            <p className="mt-2 text-red-200">
                                Check the order number and email address, then try again.
                            </p>
                        </div>
                    )}

                    {order && (
                        <div className="mt-10 rounded-3xl border border-zinc-800 bg-zinc-900 p-5 sm:p-8">
                            <p className="text-xs uppercase tracking-[0.35em] text-emerald-400">
                                Order found
                            </p>

                            <h2 className="mt-4 break-all text-3xl font-black sm:text-4xl">
                                {order.order_number}
                            </h2>

                            <div className="mt-8 grid gap-5 md:grid-cols-2">
                                <InfoCard label="Payment" value={order.payment_status} />
                                <InfoCard label="Order status" value={order.order_status} />
                                <InfoCard label="Carrier" value={order.tracking_carrier || 'Not added yet'} />
                                <InfoCard label="Tracking number" value={order.tracking_number || 'Not added yet'} />
                            </div>

                            <div className="mt-8 rounded-3xl border border-zinc-800 bg-zinc-950 p-6">
                                <p className="text-sm uppercase tracking-[0.25em] text-zinc-500">
                                    Total
                                </p>

                                <p className="mt-3 text-3xl font-black">
                                    ${Number(order.total || 0).toFixed(2)}
                                </p>
                            </div>

                            {order.items?.length > 0 && (
                                <div className="mt-8">
                                    <h3 className="text-2xl font-black">
                                        Items
                                    </h3>

                                    <div className="mt-4 space-y-3">
                                        {order.items.map((item) => (
                                            <div
                                                key={item.id}
                                                className="flex items-center justify-between gap-4 rounded-2xl border border-zinc-800 bg-zinc-950 p-5"
                                            >
                                                <div>
                                                    <p className="font-bold">
                                                        {item.product_name || item.product?.name || 'Product'}
                                                    </p>

                                                    <p className="mt-1 text-sm text-zinc-500">
                                                        ${Number(item.unit_price || item.unit_price || item.price || 0).toFixed(2)} × {item.quantity}
                                                    </p>
                                                </div>

                                                <p className="font-black">
                                                    ${Number(item.total || 0).toFixed(2)}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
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
                value={value}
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

function InfoCard({ label, value }) {
    return (
        <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5">
            <p className="text-sm text-zinc-500">
                {label}
            </p>

            <p className="mt-3 text-xl font-black">
                {value}
            </p>
        </div>
    );
}
