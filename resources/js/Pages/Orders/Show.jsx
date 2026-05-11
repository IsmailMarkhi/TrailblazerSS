import { Head, Link } from '@inertiajs/react';
import StoreNavbar from '@/Components/StoreNavbar';

export default function Show({ order, supportEmail }) {
    return (
        <>
                <StoreNavbar />
            <Head title={`${order.order_number} - Order Details`} />

            <main className="min-h-screen bg-zinc-950 text-white">
                <section className="mx-auto max-w-6xl px-4 py-10 pt-28 sm:px-6 lg:px-8">
                    <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <Link
                                href="/dashboard"
                                className="text-sm font-semibold text-zinc-400 hover:text-white"
                            >
                                ← Back to dashboard
                            </Link>

                            <p className="mt-8 text-xs uppercase tracking-[0.35em] text-zinc-500">
                                Order details
                            </p>

                            <h1 className="mt-4 break-all text-4xl font-black sm:text-5xl">
                                {order.order_number}
                            </h1>

                            <p className="mt-4 text-zinc-400">
                                Review your order, delivery status, and tracking information.
                            </p>
                        </div>

                        <a
                            href={`mailto:${supportEmail}?subject=Order support: ${order.order_number}`}
                            className="rounded-2xl border border-zinc-700 px-6 py-3 text-center font-bold hover:border-white"
                        >
                            Contact support
                        </a>
                    </div>

                    <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
                        <StatusCard title="Payment" value={order.payment_status} />
                        <StatusCard title="Order status" value={order.order_status} />
                        <StatusCard title="Carrier" value={order.tracking_carrier || 'Not added yet'} />
                        <StatusCard title="Tracking number" value={order.tracking_number || 'Not added yet'} />
                    </div>

                    <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_360px]">
                        <div className="rounded-3xl border border-zinc-800 bg-zinc-900">
                            <div className="border-b border-zinc-800 p-6">
                                <p className="text-xs uppercase tracking-[0.25em] text-zinc-500">
                                    Products
                                </p>

                                <h2 className="mt-3 text-3xl font-black">
                                    Ordered items
                                </h2>
                            </div>

                            <div className="space-y-4 p-6">
                                {order.items.map((item) => (
                                    <div
                                        key={item.id}
                                        className="flex flex-col gap-4 rounded-2xl border border-zinc-800 bg-zinc-950 p-5 sm:flex-row sm:items-center sm:justify-between"
                                    >
                                        <div>
                                            <h3 className="font-bold">{item.product_name}</h3>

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

                        <aside className="h-fit rounded-3xl border border-zinc-800 bg-zinc-900 p-6">
                            <h2 className="text-2xl font-black">Summary</h2>

                            <div className="mt-6 space-y-4 border-b border-zinc-800 pb-6">
                                <Row label="Subtotal" value={`$${order.subtotal}`} />
                                <Row label="Shipping" value={`$${order.shipping_price}`} />
                            </div>

                            <div className="mt-6">
                                <Row label="Total" value={`$${order.total}`} strong />
                            </div>

                            <div className="mt-8 rounded-2xl border border-zinc-800 bg-zinc-950 p-5">
                                <p className="text-sm text-zinc-500">Shipping address</p>
                                <p className="mt-3 whitespace-pre-line text-zinc-300">
                                    {order.shipping_address}
                                </p>
                            </div>
                        </aside>
                    </div>
                </section>
            </main>
        </>
    );
}

function StatusCard({ title, value }) {
    return (
        <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6">
            <p className="text-xs uppercase tracking-[0.25em] text-zinc-500">
                {title}
            </p>
            <h2 className="mt-4 break-words text-xl font-black">
                {value}
            </h2>
        </div>
    );
}

function Row({ label, value, strong = false }) {
    return (
        <div className={`flex items-center justify-between gap-4 ${strong ? 'text-xl font-black' : ''}`}>
            <span className="text-zinc-400">{label}</span>
            <span className="font-bold">{value}</span>
        </div>
    );
}