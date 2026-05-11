import { Head, Link, usePage } from '@inertiajs/react';
import StoreNavbar from '@/Components/StoreNavbar';

export default function Dashboard({ orders = [], cartItems = [], supportEmail }) {
    const user = usePage().props.auth?.user || {};

    return (
        <>
            <Head title="Client Dashboard - Trailblazer" />

            <main className="min-h-screen bg-zinc-950 text-white">
                <StoreNavbar />

                <section className="mx-auto max-w-7xl px-4 py-10 pt-28 sm:px-6 lg:px-8">
                    <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                        <div>
                            <p className="text-xs uppercase tracking-[0.35em] text-zinc-500">
                                Client dashboard
                            </p>

                            <h1 className="mt-4 text-4xl font-black sm:text-5xl">
                                Welcome, {user.name || 'Client'}
                            </h1>

                            <p className="mt-4 max-w-2xl text-zinc-400">
                                Track your orders, manage your cart, and contact Trailblazer support.
                            </p>
                        </div>

                        <div className="flex flex-col gap-3 sm:flex-row">
                            <Link
                                href="/shop"
                                className="rounded-2xl bg-white px-6 py-3 text-center font-bold text-black hover:bg-zinc-200"
                            >
                                Shop products
                            </Link>

                            <a
                                href={`mailto:${supportEmail || 'support@trailblazer.test'}`}
                                className="rounded-2xl border border-zinc-700 px-6 py-3 text-center font-bold hover:border-white"
                            >
                                Contact support
                            </a>

                            <Link
                                href="/profile"
                                className="rounded-2xl border border-zinc-700 px-6 py-3 text-center font-bold hover:border-white"
                            >
                                Profile settings
                            </Link>
                        </div>
                    </div>

                    <div className="mt-10 grid gap-5 md:grid-cols-3">
                        <StatCard
                            label="Email"
                            value={user.email || 'No email'}
                            helper={user.email_verified_at ? 'Verified account' : 'Email verification required'}
                            helperClass={user.email_verified_at ? 'text-emerald-400' : 'text-yellow-400'}
                        />

                        <StatCard
                            label="Orders"
                            value={orders.length}
                            helper="Latest orders linked to this email"
                        />

                        <StatCard
                            label="Cart"
                            value={cartItems.length}
                            helper="Current cart items"
                        />
                    </div>

                    <div className="mt-10 grid gap-5 md:grid-cols-3">
                        <Link
                            href="/cart"
                            className="rounded-3xl border border-zinc-800 bg-zinc-900 p-8 hover:border-white"
                        >
                            <h2 className="text-2xl font-black">View cart</h2>
                            <p className="mt-3 text-zinc-400">
                                Continue checkout with selected products.
                            </p>
                        </Link>

                        <Link
                            href="/track-order"
                            className="rounded-3xl border border-zinc-800 bg-zinc-900 p-8 hover:border-white"
                        >
                            <h2 className="text-2xl font-black">Track order</h2>
                            <p className="mt-3 text-zinc-400">
                                Check order status using order number and email.
                            </p>
                        </Link>

                        <a
                            href={`mailto:${supportEmail || 'support@trailblazer.test'}`}
                            className="rounded-3xl border border-zinc-800 bg-zinc-900 p-8 hover:border-white"
                        >
                            <h2 className="text-2xl font-black">Need help?</h2>
                            <p className="mt-3 text-zinc-400">
                                Send us an email for support and order questions.
                            </p>
                        </a>
                    </div>

                    <div className="mt-10 rounded-3xl border border-zinc-800 bg-zinc-900">
                        <div className="border-b border-zinc-800 p-6">
                            <p className="text-xs uppercase tracking-[0.25em] text-zinc-500">
                                Order history
                            </p>
                            <h2 className="mt-3 text-3xl font-black">
                                My latest orders
                            </h2>
                        </div>

                        {orders.length === 0 ? (
                            <div className="p-8 text-zinc-400">
                                You have no orders yet.
                            </div>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full min-w-[760px] text-left">
                                    <thead className="border-b border-zinc-800 text-xs uppercase tracking-[0.2em] text-zinc-500">
                                        <tr>
                                            <th className="px-6 py-5">Order</th>
                                            <th className="px-6 py-5">Total</th>
                                            <th className="px-6 py-5">Payment</th>
                                            <th className="px-6 py-5">Status</th>
                                            <th className="px-6 py-5">Action</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {orders.map((order) => (
                                            <tr
                                                key={order.id}
                                                className="border-b border-zinc-800 last:border-b-0"
                                            >
                                                <td className="px-6 py-5 font-bold">
                                                    {order.order_number}
                                                </td>

                                                <td className="px-6 py-5 font-bold">
                                                    ${order.total}
                                                </td>

                                                <td className="px-6 py-5">
                                                    {order.payment_status}
                                                </td>

                                                <td className="px-6 py-5">
                                                    {order.order_status}
                                                </td>

                                                <td className="px-6 py-5">
                                                    <Link
                                                        href={`/orders/${order.id}`}
                                                        className="rounded-xl bg-white px-4 py-2 text-sm font-bold text-black"
                                                    >
                                                        View
                                                    </Link>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>

                    <div className="mt-10 rounded-3xl border border-zinc-800 bg-zinc-900">
                        <div className="border-b border-zinc-800 p-6">
                            <p className="text-xs uppercase tracking-[0.25em] text-zinc-500">
                                Cart details
                            </p>
                            <h2 className="mt-3 text-3xl font-black">
                                Current cart
                            </h2>
                        </div>

                        {cartItems.length === 0 ? (
                            <div className="p-8 text-zinc-400">
                                Your cart is empty.
                            </div>
                        ) : (
                            <div className="grid gap-4 p-6 md:grid-cols-2">
                                {cartItems.map((item) => (
                                    <div
                                        key={item.id}
                                        className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5"
                                    >
                                        <h3 className="font-bold">
                                            {item.product?.name || item.product_name || 'Product'}
                                        </h3>

                                        <p className="mt-2 text-sm text-zinc-400">
                                            Quantity: {item.quantity}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </section>
            </main>
        </>
    );
}

function StatCard({ label, value, helper, helperClass = 'text-zinc-400' }) {
    return (
        <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6">
            <p className="text-xs uppercase tracking-[0.25em] text-zinc-500">
                {label}
            </p>

            <h2 className="mt-4 break-all text-2xl font-black">
                {value}
            </h2>

            <p className={`mt-2 text-sm ${helperClass}`}>
                {helper}
            </p>
        </div>
    );
}
