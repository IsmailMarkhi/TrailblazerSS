import { Head, Link, useForm } from '@inertiajs/react';
import StoreNavbar from '@/Components/StoreNavbar';

export default function Show({ order }) {
    const { data, setData, patch, processing, errors } = useForm({
        order_status: order.order_status || 'paid',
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
            <Head title={`Manage ${order.order_number} - Trailblazer`} />

            <main className="min-h-screen bg-zinc-950 text-white">
                <StoreNavbar />

                <section className="mx-auto max-w-7xl px-4 py-10 pt-28 sm:px-6 lg:px-8">
                    <Link href="/admin/orders" className="text-sm font-bold text-zinc-400 hover:text-white">
                        ← Back to orders
                    </Link>

                    <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_420px]">
                        <section>
                            <p className="text-xs uppercase tracking-[0.35em] text-zinc-500">
                                Fulfillment workflow
                            </p>

                            <h1 className="mt-4 break-all text-4xl font-black sm:text-5xl">
                                {order.order_number}
                            </h1>

                            <div className="mt-8 grid gap-4 md:grid-cols-3">
                                <Info label="Payment" value={order.payment_status} />
                                <Info label="Status" value={order.order_status} />
                                <Info label="Total" value={`$${Number(order.total || 0).toFixed(2)}`} />
                            </div>

                            <div className="mt-8 rounded-3xl border border-zinc-800 bg-zinc-900 p-6">
                                <h2 className="text-2xl font-black">Customer</h2>

                                <div className="mt-5 grid gap-4 md:grid-cols-2">
                                    <Info label="Name" value={order.customer_name || order.user?.name || 'N/A'} />
                                    <Info label="Email" value={order.customer_email || order.user?.email || 'N/A'} />
                                    <Info label="Phone" value={order.customer_phone || 'N/A'} />
                                    <Info label="Address" value={order.shipping_address || 'N/A'} />
                                </div>
                            </div>

                            <div className="mt-8 rounded-3xl border border-zinc-800 bg-zinc-900">
                                <div className="border-b border-zinc-800 p-6">
                                    <h2 className="text-2xl font-black">Items for CJ</h2>
                                    <p className="mt-2 text-zinc-400">
                                        Use these items to place the order manually in CJdropshipping.
                                    </p>
                                </div>

                                <div className="grid gap-4 p-6">
                                    {order.items?.map((item) => (
                                        <div key={item.id} className="grid gap-4 rounded-2xl border border-zinc-800 bg-zinc-950 p-5 md:grid-cols-[100px_1fr_auto] md:items-center">
                                            <div className="h-24 w-24 overflow-hidden rounded-xl bg-white">
                                                {item.product?.image_url || item.product?.image || item.product?.image_path ? (
                                                    <img
                                                        src={item.product?.image_url || item.product?.image || item.product?.image_path}
                                                        alt={item.product_name}
                                                        className="h-full w-full object-contain p-2"
                                                    />
                                                ) : (
                                                    <div className="flex h-full w-full items-center justify-center text-xs text-zinc-500">
                                                        No image
                                                    </div>
                                                )}
                                            </div>

                                            <div>
                                                <h3 className="font-black">{item.product_name}</h3>
                                                <p className="mt-2 text-sm text-zinc-500">
                                                    Quantity: {item.quantity}
                                                </p>
                                                <p className="mt-1 text-sm text-zinc-500">
                                                    Unit price: ${Number(item.unit_price || 0).toFixed(2)}
                                                </p>
                                            </div>

                                            <p className="text-xl font-black">
                                                ${Number(item.total || 0).toFixed(2)}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </section>

                        <aside className="h-fit rounded-3xl border border-zinc-800 bg-zinc-900 p-6 lg:sticky lg:top-28">
                            <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">
                                Admin action
                            </p>

                            <h2 className="mt-3 text-3xl font-black">
                                Update workflow
                            </h2>

                            <form onSubmit={submit} className="mt-6 space-y-5">
                                <div>
                                    <label className="text-sm font-bold text-zinc-300">Order status</label>
                                    <select
                                        value={data.order_status}
                                        onChange={(e) => setData('order_status', e.target.value)}
                                        className="mt-2 w-full rounded-2xl border border-zinc-800 bg-zinc-950 px-4 py-4 text-white outline-none focus:border-white"
                                    >
                                        <option value="paid">Paid</option>
                                        <option value="processing">Processing</option>
                                        <option value="preparing">Preparing CJ order</option>
                                        <option value="shipped">Shipped</option>
                                        <option value="delivered">Delivered</option>
                                        <option value="cancelled">Cancelled</option>
                                    </select>

                                    {errors.order_status && <p className="mt-2 text-sm text-red-400">{errors.order_status}</p>}
                                </div>

                                <div>
                                    <label className="text-sm font-bold text-zinc-300">Tracking carrier</label>
                                    <input
                                        type="text"
                                        value={data.tracking_carrier}
                                        onChange={(e) => setData('tracking_carrier', e.target.value)}
                                        placeholder="CJPacket / DHL / YunExpress"
                                        className="mt-2 w-full rounded-2xl border border-zinc-800 bg-zinc-950 px-4 py-4 text-white outline-none placeholder:text-zinc-600 focus:border-white"
                                    />
                                </div>

                                <div>
                                    <label className="text-sm font-bold text-zinc-300">Tracking number</label>
                                    <input
                                        type="text"
                                        value={data.tracking_number}
                                        onChange={(e) => setData('tracking_number', e.target.value)}
                                        placeholder="Tracking ID"
                                        className="mt-2 w-full rounded-2xl border border-zinc-800 bg-zinc-950 px-4 py-4 text-white outline-none placeholder:text-zinc-600 focus:border-white"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="w-full rounded-2xl bg-white px-6 py-4 font-black text-black hover:bg-zinc-200 disabled:opacity-60"
                                >
                                    {processing ? 'Saving...' : 'Save workflow'}
                                </button>
                            </form>


                            <div className="mt-8 rounded-2xl border border-emerald-900 bg-emerald-950/30 p-5">
                                <h3 className="text-xl font-black">CJdropshipping automation</h3>

                                <div className="mt-4 space-y-2 text-sm text-zinc-300">
                                    <p><span className="text-zinc-500">CJ status:</span> {order.cj_status || 'not_sent'}</p>
                                    <p><span className="text-zinc-500">CJ order ID:</span> {order.cj_order_id || 'Not created yet'}</p>
                                    {order.cj_error && <p className="text-red-400">Error: {order.cj_error}</p>}
                                    {order.cj_pay_url && (
                                        <a href={order.cj_pay_url} target="_blank" rel="noreferrer" className="inline-block font-black text-emerald-300 underline">
                                            Open CJ payment link
                                        </a>
                                    )}
                                </div>

                                <button
                                    type="button"
                                    onClick={() => {
                                        if (confirm('Send this paid order to CJdropshipping now?')) {
                                            document.getElementById('send-cj-form')?.submit();
                                        }
                                    }}
                                    className="mt-5 w-full rounded-2xl bg-emerald-400 px-5 py-4 font-black text-black hover:bg-emerald-300"
                                >
                                    Send to CJdropshipping
                                </button>

                                <form id="send-cj-form" method="POST" action={`/admin/orders/${order.id}/send-to-cj`} className="hidden">
                                    <input type="hidden" name="_token" value={document.querySelector('meta[name=csrf-token]')?.content || ''} />
                                </form>
                            </div>

                            <div className="mt-8 rounded-2xl border border-zinc-800 bg-zinc-950 p-5">
                                <h3 className="font-black">CJ steps</h3>
                                <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-zinc-400">
                                    <li>Open CJdropshipping.</li>
                                    <li>Search/import product or use SKU.</li>
                                    <li>Place order with customer address.</li>
                                    <li>Pay CJ supplier/shipping.</li>
                                    <li>Copy tracking number here.</li>
                                    <li>Set status to shipped.</li>
                                </ol>
                            </div>
                        </aside>
                    </div>
                </section>
            </main>
        </>
    );
}

function Info({ label, value }) {
    return (
        <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5">
            <p className="text-sm text-zinc-500">{label}</p>
            <p className="mt-2 break-all text-lg font-black">{value}</p>
        </div>
    );
}
