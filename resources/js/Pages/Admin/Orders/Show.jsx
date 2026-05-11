import { Head, Link, useForm } from '@inertiajs/react';

export default function Show({ order }) {
    const { data, setData, patch, processing, errors } = useForm({
        payment_status: order.payment_status || 'pending',
        order_status: order.order_status || 'pending',
        tracking_number: order.tracking_number || '',
        tracking_carrier: order.tracking_carrier || '',
    });

    const submit = (e) => {
        e.preventDefault();
        patch(`/admin/orders/${order.id}`, {
            preserveScroll: true,
        });
    };

    return (
        <>
            <Head title={`${order.order_number} - Admin Order`} />

            <main className="min-h-screen bg-zinc-950 text-white">
                <section className="mx-auto max-w-7xl px-6 py-16">
                    <Link href="/admin/orders" className="text-sm text-zinc-400 hover:text-white">
                        ← Back to orders
                    </Link>

                    <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_420px]">
                        <div>
                            <p className="text-sm uppercase tracking-[0.3em] text-zinc-500">
                                Order details
                            </p>

                            <h1 className="mt-4 text-5xl font-black">
                                {order.order_number}
                            </h1>

                            <div className="mt-8 grid gap-5 md:grid-cols-2">
                                <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6">
                                    <p className="text-sm uppercase tracking-[0.25em] text-zinc-500">
                                        Customer
                                    </p>

                                    <h2 className="mt-4 text-xl font-bold">
                                        {order.customer_name}
                                    </h2>

                                    <p className="mt-2 text-zinc-400">
                                        {order.customer_email}
                                    </p>

                                    {order.customer_phone && (
                                        <p className="mt-2 text-zinc-400">
                                            {order.customer_phone}
                                        </p>
                                    )}
                                </div>

                                <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6">
                                    <p className="text-sm uppercase tracking-[0.25em] text-zinc-500">
                                        Shipping address
                                    </p>

                                    <p className="mt-4 whitespace-pre-line text-zinc-300">
                                        {order.shipping_address}
                                    </p>
                                </div>
                            </div>

                            <div className="mt-8 rounded-3xl border border-zinc-800 bg-zinc-900 p-6">
                                <h2 className="text-2xl font-black">
                                    Items
                                </h2>

                                <div className="mt-6 space-y-4">
                                    {order.items.map((item) => (
                                        <div
                                            key={item.id}
                                            className="flex flex-col gap-3 rounded-2xl border border-zinc-800 p-5 sm:flex-row sm:items-center sm:justify-between"
                                        >
                                            <div>
                                                <h3 className="font-bold">
                                                    {item.product_name}
                                                </h3>

                                                <p className="mt-1 text-sm text-zinc-400">
                                                    ${item.unit_price} × {item.quantity}
                                                </p>
                                            </div>

                                            <p className="text-xl font-black">
                                                ${item.total}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <aside className="h-fit rounded-3xl border border-zinc-800 bg-zinc-900 p-6">
                            <h2 className="text-2xl font-black">
                                Update order
                            </h2>

                            <div className="mt-6 space-y-4 border-b border-zinc-800 pb-6">
                                <div className="flex justify-between">
                                    <span className="text-zinc-400">Subtotal</span>
                                    <span className="font-bold">${order.subtotal}</span>
                                </div>

                                <div className="flex justify-between">
                                    <span className="text-zinc-400">Shipping</span>
                                    <span className="font-bold">${order.shipping_price}</span>
                                </div>

                                <div className="flex justify-between text-xl font-black">
                                    <span>Total</span>
                                    <span>${order.total}</span>
                                </div>
                            </div>

                            <form onSubmit={submit} className="mt-6 space-y-5">
                                <div>
                                    <label className="text-sm font-bold text-zinc-300">
                                        Payment status
                                    </label>

                                    <select
                                        value={data.payment_status}
                                        onChange={(e) => setData('payment_status', e.target.value)}
                                        className="mt-2 w-full rounded-2xl border border-zinc-800 bg-zinc-950 px-4 py-4 text-white outline-none focus:border-white"
                                    >
                                        <option value="pending">pending</option>
                                        <option value="paid">paid</option>
                                        <option value="failed">failed</option>
                                        <option value="refunded">refunded</option>
                                    </select>

                                    {errors.payment_status && (
                                        <p className="mt-2 text-sm text-red-400">
                                            {errors.payment_status}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label className="text-sm font-bold text-zinc-300">
                                        Order status
                                    </label>

                                    <select
                                        value={data.order_status}
                                        onChange={(e) => setData('order_status', e.target.value)}
                                        className="mt-2 w-full rounded-2xl border border-zinc-800 bg-zinc-950 px-4 py-4 text-white outline-none focus:border-white"
                                    >
                                        <option value="pending">pending</option>
                                        <option value="processing">processing</option>
                                        <option value="shipped">shipped</option>
                                        <option value="delivered">delivered</option>
                                        <option value="cancelled">cancelled</option>
                                    </select>

                                    {errors.order_status && (
                                        <p className="mt-2 text-sm text-red-400">
                                            {errors.order_status}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label className="text-sm font-bold text-zinc-300">
                                        Tracking carrier
                                    </label>

                                    <input
                                        value={data.tracking_carrier}
                                        onChange={(e) => setData('tracking_carrier', e.target.value)}
                                        className="mt-2 w-full rounded-2xl border border-zinc-800 bg-zinc-950 px-4 py-4 text-white outline-none focus:border-white"
                                        placeholder="DHL, FedEx, YunExpress..."
                                    />

                                    {errors.tracking_carrier && (
                                        <p className="mt-2 text-sm text-red-400">
                                            {errors.tracking_carrier}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label className="text-sm font-bold text-zinc-300">
                                        Tracking number
                                    </label>

                                    <input
                                        value={data.tracking_number}
                                        onChange={(e) => setData('tracking_number', e.target.value)}
                                        className="mt-2 w-full rounded-2xl border border-zinc-800 bg-zinc-950 px-4 py-4 text-white outline-none focus:border-white"
                                        placeholder="TRK123456789"
                                    />

                                    {errors.tracking_number && (
                                        <p className="mt-2 text-sm text-red-400">
                                            {errors.tracking_number}
                                        </p>
                                    )}
                                </div>

                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="w-full rounded-2xl bg-white px-6 py-4 font-black text-black hover:bg-zinc-200 disabled:opacity-60"
                                >
                                    {processing ? 'Saving...' : 'Save changes'}
                                </button>
                            </form>
                        </aside>
                    </div>
                </section>
            </main>
        </>
    );
}
