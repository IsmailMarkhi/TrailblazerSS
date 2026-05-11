import { Head, Link } from '@inertiajs/react';
import StoreNavbar from '@/Components/StoreNavbar';
import StoreFooter from '@/Components/StoreFooter';
import CookieBanner from '@/Components/CookieBanner';
import OrderJourneyTracker from '@/Components/OrderJourneyTracker';

export default function Show({ order }) {
    return (
        <>
            <Head title={`Order ${order.order_number} - Trailblazer`} />

            <main className="min-h-screen bg-zinc-950 text-white">
                <StoreNavbar />

                <section className="mx-auto max-w-5xl px-4 py-10 pt-28 sm:px-6 lg:px-8">
                    <p className="text-xs uppercase tracking-[0.35em] text-emerald-400">
                        Order tracking
                    </p>

                    <h1 className="mt-4 break-all text-4xl font-black sm:text-5xl">
                        {order.order_number}
                    </h1>

                    <div className="mt-8">
                        <OrderJourneyTracker status={order.order_status} />
                    </div>

                    <div className="mt-8 grid gap-4 md:grid-cols-2">
                        <Info label="Payment status" value={order.payment_status} />
                        <Info label="Order status" value={order.order_status} />
                        <Info label="Carrier" value={order.tracking_carrier || 'Not added yet'} />
                        <Info label="Tracking number" value={order.tracking_number || 'Not added yet'} />
                    </div>

                    <div className="mt-8 rounded-3xl border border-zinc-800 bg-zinc-900 p-6">
                        <h2 className="text-2xl font-black">Items</h2>

                        <div className="mt-5 space-y-4">
                            {order.items?.map((item) => (
                                <div key={item.id} className="flex items-center justify-between gap-4 rounded-2xl border border-zinc-800 bg-zinc-950 p-5">
                                    <div>
                                        <p className="font-black">{item.product_name}</p>
                                        <p className="mt-1 text-sm text-zinc-500">Qty: {item.quantity}</p>
                                    </div>

                                    <p className="font-black">${Number(item.total || 0).toFixed(2)}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                        <Link href="/dashboard" className="rounded-2xl bg-white px-6 py-4 text-center font-black text-black">
                            Dashboard
                        </Link>

                        <Link href="/shop" className="rounded-2xl border border-zinc-700 px-6 py-4 text-center font-black hover:border-white">
                            Continue shopping
                        </Link>
                    </div>
                </section>
                            <StoreFooter />
                <CookieBanner />
            </main>
        </>
    );
}

function Info({ label, value }) {
    return (
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5">
            <p className="text-sm text-zinc-500">{label}</p>
            <p className="mt-2 break-all text-xl font-black">{value}</p>
        </div>
    );
}
