import { Head, Link } from '@inertiajs/react';

export default function Index({ orders }) {
    const orderList = orders?.data || [];

    return (
        <>
            <Head title="Admin Orders - Trailblazer" />

            <main className="min-h-screen bg-zinc-950 text-white">
                <section className="mx-auto max-w-7xl px-6 py-16">
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <p className="text-sm uppercase tracking-[0.3em] text-zinc-500">
                                Admin
                            </p>

                            <h1 className="mt-4 text-5xl font-black">
                                Orders
                            </h1>

                            <p className="mt-4 text-zinc-400">
                                Manage payment status, order progress, and tracking.
                            </p>
                        </div>

                        <Link
                            href="/dashboard"
                            className="rounded-2xl border border-zinc-700 px-6 py-3 font-bold hover:border-white"
                        >
                            Dashboard
                        </Link>
                    </div>

                    <div className="mt-10 overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900">
                        {orderList.length === 0 ? (
                            <div className="p-10 text-center">
                                <h2 className="text-2xl font-bold">
                                    No orders yet.
                                </h2>
                                <p className="mt-3 text-zinc-400">
                                    New customer orders will appear here.
                                </p>
                            </div>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full min-w-[900px] text-left">
                                    <thead className="border-b border-zinc-800 text-sm uppercase tracking-[0.2em] text-zinc-500">
                                        <tr>
                                            <th className="px-6 py-5">Order</th>
                                            <th className="px-6 py-5">Customer</th>
                                            <th className="px-6 py-5">Items</th>
                                            <th className="px-6 py-5">Total</th>
                                            <th className="px-6 py-5">Payment</th>
                                            <th className="px-6 py-5">Status</th>
                                            <th className="px-6 py-5">Action</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {orderList.map((order) => (
                                            <tr
                                                key={order.id}
                                                className="border-b border-zinc-800 last:border-b-0"
                                            >
                                                <td className="px-6 py-5 font-bold">
                                                    {order.order_number}
                                                </td>

                                                <td className="px-6 py-5">
                                                    <div className="font-semibold">
                                                        {order.customer_name}
                                                    </div>
                                                    <div className="mt-1 text-sm text-zinc-400">
                                                        {order.customer_email}
                                                    </div>
                                                </td>

                                                <td className="px-6 py-5">
                                                    {order.items_count}
                                                </td>

                                                <td className="px-6 py-5 font-bold">
                                                    ${order.total}
                                                </td>

                                                <td className="px-6 py-5">
                                                    <span className="rounded-full border border-zinc-700 px-3 py-1 text-sm">
                                                        {order.payment_status}
                                                    </span>
                                                </td>

                                                <td className="px-6 py-5">
                                                    <span className="rounded-full border border-zinc-700 px-3 py-1 text-sm">
                                                        {order.order_status}
                                                    </span>
                                                </td>

                                                <td className="px-6 py-5">
                                                    <Link
                                                        href={`/admin/orders/${order.id}`}
                                                        className="rounded-xl bg-white px-4 py-2 text-sm font-bold text-black hover:bg-zinc-200"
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
                </section>
            </main>
        </>
    );
}
