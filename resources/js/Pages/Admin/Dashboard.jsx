import { Head, Link, router } from '@inertiajs/react';

export default function Dashboard({ stats, users = [], orders = [] }) {
    const logout = () => {
        router.post('/logout');
    };

    return (
        <>
            <Head title="Admin Dashboard - Trailblazer" />

            <main className="min-h-screen bg-zinc-950 text-white">
                <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                    <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                        <div>
                            <p className="text-xs uppercase tracking-[0.35em] text-zinc-500">
                                Admin dashboard
                            </p>

                            <h1 className="mt-4 text-4xl font-black sm:text-5xl">
                                Trailblazer Admin
                            </h1>

                            <p className="mt-4 max-w-2xl text-zinc-400">
                                Manage clients, orders, products, payments, tracking, and store activity.
                            </p>
                        </div>

                        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                            <Link href="/admin/cj-products"
                               className="rounded-2xl border border-zinc-700 px-6 py-3 text-center font-bold hover:border-white">
                               Import from CJ
                           </Link>
                            <Link
                                href="/admin/products"
                                className="rounded-2xl border border-zinc-700 px-6 py-3 text-center font-bold hover:border-white">
                                Manage products
                            </Link>

                            <Link
                                href="/admin/orders"
                                className="rounded-2xl bg-white px-6 py-3 text-center font-bold text-black hover:bg-zinc-200"
                            >
                                Manage orders
                            </Link>

                            <Link
                                href="/shop"
                                className="rounded-2xl border border-zinc-700 px-6 py-3 text-center font-bold hover:border-white"
                            >
                                View store
                            </Link>

                            <button
                                type="button"
                                onClick={logout}
                                className="rounded-2xl border border-red-900 px-6 py-3 text-center font-bold text-red-400 hover:border-red-400"
                            >
                                Logout
                            </button>
                        </div>
                    </div>

                    <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        <Stat title="Users" value={stats?.users ?? 0} />
                        <Stat title="Clients" value={stats?.clients ?? 0} />
                        <Stat title="Orders" value={stats?.orders ?? 0} />
                        <Stat title="Revenue" value={`$${stats?.revenue ?? 0}`} />
                    </div>

                    <div className="mt-10 grid gap-8 xl:grid-cols-2">
                        <Panel title="Latest clients">
                            {users.length === 0 ? (
                                <p className="text-zinc-400">No users found.</p>
                            ) : (
                                <div className="space-y-4">
                                    {users.map((user) => (
                                        <div
                                            key={user.id}
                                            className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5"
                                        >
                                            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                                                <div>
                                                    <h3 className="font-bold">{user.name}</h3>

                                                    <p className="mt-1 break-all text-sm text-zinc-400">
                                                        {user.email}
                                                    </p>

                                                    <p className="mt-1 text-sm text-zinc-500">
                                                        {user.phone || 'No phone'}
                                                    </p>
                                                </div>

                                                <span className="w-fit rounded-full border border-zinc-700 px-3 py-1 text-sm">
                                                    {user.role}
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </Panel>

                        <Panel title="Latest orders">
                            {orders.length === 0 ? (
                                <p className="text-zinc-400">No orders found.</p>
                            ) : (
                                <div className="space-y-4">
                                    {orders.map((order) => (
                                        <Link
                                            key={order.id}
                                            href={`/admin/orders/${order.id}`}
                                            className="block rounded-2xl border border-zinc-800 bg-zinc-950 p-5 hover:border-white"
                                        >
                                            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                                                <div>
                                                    <h3 className="font-bold">{order.order_number}</h3>

                                                    <p className="mt-1 text-sm text-zinc-400">
                                                        {order.customer_email}
                                                    </p>
                                                </div>

                                                <div className="text-left sm:text-right">
                                                    <p className="font-bold">${order.total}</p>

                                                    <p className="mt-1 text-sm text-zinc-400">
                                                        {order.order_status}
                                                    </p>
                                                </div>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </Panel>
                    </div>
                </section>
            </main>
        </>
    );
}

function Stat({ title, value }) {
    return (
        <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6">
            <p className="text-xs uppercase tracking-[0.25em] text-zinc-500">
                {title}
            </p>

            <h2 className="mt-4 text-3xl font-black">
                {value}
            </h2>
        </div>
    );
}

function Panel({ title, children }) {
    return (
        <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6">
            <h2 className="text-2xl font-black">
                {title}
            </h2>

            <div className="mt-6">
                {children}
            </div>
        </div>
    );
}