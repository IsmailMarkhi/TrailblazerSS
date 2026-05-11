import { Head, Link } from '@inertiajs/react';
import StoreNavbar from '@/Components/StoreNavbar';

export default function Index({ orders = [], stats = {}, activeStatus = 'all' }) {
    const filters = [
        ['all', 'All'],
        ['paid', 'Paid'],
        ['processing', 'Processing'],
        ['preparing', 'Preparing'],
        ['shipped', 'Shipped'],
        ['delivered', 'Delivered'],
    ];

    return (
        <>
            <Head title="Admin Orders - Trailblazer" />

            <main className="min-h-screen bg-zinc-950 text-white">
                <StoreNavbar />

                <section className="mx-auto max-w-7xl px-4 py-10 pt-28 sm:px-6 lg:px-8">
                    <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                        <div>
                            <p className="text-xs uppercase tracking-[0.35em] text-zinc-500">
                                Admin workflow
                            </p>

                            <h1 className="mt-4 text-4xl font-black sm:text-5xl">
                                Paid orders
                            </h1>

                            <p className="mt-4 max-w-2xl text-zinc-400">
                                Confirm paid orders, prepare CJ fulfillment, add tracking, and update customer status.
                            </p>
                        </div>

                        <Link
                            href="/admin"
                            className="rounded-2xl border border-zinc-700 px-6 py-3 text-center font-black hover:border-white"
                        >
                            Admin dashboard
                        </Link>
                    </div>

                    <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
                        {filters.map(([key, label]) => (
                            <Link
                                key={key}
                                href={`/admin/orders?status=${key}`}
                                className={`rounded-3xl border p-5 ${
                                    activeStatus === key
                                        ? 'border-white bg-white text-black'
                                        : 'border-zinc-800 bg-zinc-900 text-white hover:border-white'
                                }`}
                            >
                                <p className="text-sm font-black">{label}</p>
                                <p className="mt-3 text-3xl font-black">{stats[key] ?? 0}</p>
                            </Link>
                        ))}
                    </div>

                    <div className="mt-10 overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900">
                        <div className="border-b border-zinc-800 p-6">
                            <h2 className="text-2xl font-black">Orders</h2>
                        </div>

                        {orders.length === 0 ? (
                            <div className="p-8 text-zinc-400">No orders found.</div>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full min-w-[980px] text-left">
                                    <thead className="border-b border-zinc-800 text-xs uppercase tracking-[0.2em] text-zinc-500">
                                        <tr>
                                            <th className="px-6 py-5">Order</th>
                                            <th className="px-6 py-5">Customer</th>
                                            <th className="px-6 py-5">Total</th>
                                            <th className="px-6 py-5">Payment</th>
                                            <th className="px-6 py-5">Status</th>
                                            <th className="px-6 py-5">Tracking</th>
                                            <th className="px-6 py-5">Action</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {orders.map((order) => (
                                            <tr key={order.id} className="border-b border-zinc-800 last:border-b-0">
                                                <td className="px-6 py-5 font-black">{order.order_number}</td>
                                                <td className="px-6 py-5">
                                                    <p className="font-bold">{order.customer_name || order.user?.name || 'Customer'}</p>
                                                    <p className="mt-1 text-sm text-zinc-500">{order.customer_email || order.user?.email}</p>
                                                </td>
                                                <td className="px-6 py-5 font-black">${Number(order.total || 0).toFixed(2)}</td>
                                                <td className="px-6 py-5">
                                                    <Badge value={order.payment_status} />
                                                </td>
                                                <td className="px-6 py-5">
                                                    <Badge value={order.order_status} />
                                                </td>
                                                <td className="px-6 py-5 text-sm text-zinc-400">
                                                    {order.tracking_number || 'Not added'}
                                                </td>
                                                <td className="px-6 py-5">
                                                    <Link
                                                        href={`/admin/orders/${order.id}`}
                                                        className="rounded-xl bg-white px-4 py-2 text-sm font-black text-black hover:bg-zinc-200"
                                                    >
                                                        Manage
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

function Badge({ value }) {
    const styles = {
        paid: 'border-emerald-800 bg-emerald-950 text-emerald-300',
        processing: 'border-blue-800 bg-blue-950 text-blue-300',
        preparing: 'border-yellow-800 bg-yellow-950 text-yellow-300',
        shipped: 'border-purple-800 bg-purple-950 text-purple-300',
        delivered: 'border-emerald-800 bg-emerald-950 text-emerald-300',
        pending: 'border-zinc-700 bg-zinc-950 text-zinc-400',
        cancelled: 'border-red-800 bg-red-950 text-red-300',
    };

    return (
        <span className={`rounded-full border px-3 py-1 text-xs font-black uppercase ${styles[value] || styles.pending}`}>
            {value || 'pending'}
        </span>
    );
}
