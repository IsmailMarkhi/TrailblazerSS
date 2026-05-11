import { Head, Link, usePage } from '@inertiajs/react';
import { PayPalButtons, PayPalScriptProvider } from '@paypal/react-paypal-js';
import StoreNavbar from '@/Components/StoreNavbar';

export default function Index({
    cartItems = [],
    subtotal = '0.00',
    shipping = '0.00',
    total = '0.00',
}) {
    const { csrf_token } = usePage().props;
    const clientId = import.meta.env.VITE_PAYPAL_CLIENT_ID;
    const totalItems = cartItems.reduce((sum, item) => sum + Number(item.quantity || 0), 0);

    return (
        <>
            <Head title="Checkout - Trailblazer" />

            <main className="min-h-screen bg-slate-50 text-slate-950">
                <StoreNavbar />

                <section className="mx-auto grid max-w-7xl gap-6 px-4 pt-28 lg:grid-cols-[1fr_560px] lg:px-8">
                    <section className="pb-12 lg:border-r lg:border-slate-200 lg:pr-10">
                        <Link href="/cart" className="text-sm font-bold text-slate-500 hover:text-slate-950">
                            ← Back to cart
                        </Link>

                        <div className="mt-8">
                            <p className="text-xs font-black uppercase tracking-[0.35em] text-slate-400">
                                Secure checkout
                            </p>

                            <h1 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">
                                Payment
                            </h1>

                            <p className="mt-4 max-w-2xl text-slate-500">
                                Pay with PayPal or Visa/Mastercard. Card data is handled securely by PayPal.
                            </p>
                        </div>

                        <div className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                            <h2 className="text-2xl font-black">
                                Payment method
                            </h2>

                            <p className="mt-3 text-sm leading-6 text-slate-500">
                                PayPal will show available payment options depending on buyer country and account eligibility.
                            </p>
                        </div>
                    </section>

                    <aside className="pb-12 lg:sticky lg:top-24 lg:h-fit">
                        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                            <p className="text-xs font-black uppercase tracking-[0.25em] text-slate-400">
                                Cart summary
                            </p>

                            {cartItems.length === 0 ? (
                                <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center">
                                    <h2 className="text-xl font-black">Your cart is empty.</h2>

                                    <Link href="/shop" className="mt-5 inline-block rounded-xl bg-slate-950 px-5 py-3 font-black text-white">
                                        Shop products
                                    </Link>
                                </div>
                            ) : (
                                <>
                                    <div className="mt-6 space-y-4">
                                        {cartItems.map((item) => {
                                            const image = item.product?.image_url || item.product?.image || item.product?.image_path || '';
                                            const itemTotal = Number(item.total || 0).toFixed(2);

                                            return (
                                                <div key={item.id} className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-4">
                                                    <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-white">
                                                        {image ? (
                                                            <img
                                                                src={image}
                                                                alt={item.product?.name || 'Product'}
                                                                className="h-full w-full object-contain p-2"
                                                            />
                                                        ) : (
                                                            <div className="flex h-full w-full items-center justify-center text-xs text-slate-400">
                                                                No image
                                                            </div>
                                                        )}
                                                    </div>

                                                    <div className="min-w-0 flex-1">
                                                        <p className="line-clamp-2 font-bold text-slate-950">
                                                            {item.product?.name || item.product_name || 'Product'}
                                                        </p>
                                                        <p className="mt-1 text-sm text-slate-500">Qty: {item.quantity}</p>
                                                    </div>

                                                    <p className="shrink-0 font-black">${itemTotal}</p>
                                                </div>
                                            );
                                        })}
                                    </div>

                                    <div className="mt-6 space-y-4 border-t border-slate-200 pt-6">
                                        <SummaryRow label="Items subtotal" value={`$${subtotal}`} />
                                        <SummaryRow label="Shipping" value={Number(shipping) > 0 ? `$${shipping}` : 'Included'} />
                                        <SummaryRow label="Total items" value={totalItems} />
                                    </div>

                                    <div className="my-6 h-px bg-slate-200" />

                                    <div className="flex items-center justify-between gap-4 text-xl font-black">
                                        <span>Total</span>
                                        <span>${total}</span>
                                    </div>

                                    <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
                                        {!clientId ? (
                                            <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-bold text-red-700">
                                                Missing VITE_PAYPAL_CLIENT_ID in .env
                                            </div>
                                        ) : (
                                            <PayPalScriptProvider
                                                options={{
                                                    clientId,
                                                    currency: 'USD',
                                                    intent: 'capture',
                                                    components: 'buttons',
                                                }}
                                            >
                                                <PayPalButtons
                                                    style={{
                                                        layout: 'vertical',
                                                        color: 'gold',
                                                        shape: 'rect',
                                                        label: 'paypal',
                                                    }}
                                                    createOrder={async () => {
                                                        const response = await fetch('/paypal/orders', {
                                                            method: 'POST',
                                                            headers: {
                                                                'Content-Type': 'application/json',
                                                                'X-CSRF-TOKEN': csrf_token,
                                                            },
                                                        });

                                                        const json = await response.json();

                                                        if (!response.ok) {
                                                            throw new Error(json.message || 'Unable to create PayPal order.');
                                                        }

                                                        return json.id;
                                                    }}
                                                    onApprove={async (data) => {
                                                        const response = await fetch(`/paypal/orders/${data.orderID}/capture`, {
                                                            method: 'POST',
                                                            headers: {
                                                                'Content-Type': 'application/json',
                                                                'X-CSRF-TOKEN': csrf_token,
                                                            },
                                                        });

                                                        const json = await response.json();

                                                        if (!response.ok) {
                                                            console.error('PayPal local capture failed:', json);
                                                            alert(json.message || 'Payment confirmation failed. Check Laravel logs.');
                                                            return;
                                                        }

                                                        alert('Payment completed successfully.');
                                                        window.location.href = '/shop';
                                                    }}
                                                    onCancel={() => alert('Payment cancelled.')}
                                                    onError={(err) => {
                                                        console.error(err);
                                                        alert('Payment failed. Check console.');
                                                    }}
                                                />
                                            </PayPalScriptProvider>
                                        )}

                                        <p className="mt-4 text-center text-xs italic text-slate-400">
                                            Powered by <span className="font-black not-italic text-[#003087]">Pay</span><span className="font-black not-italic text-[#0070ba]">Pal</span>
                                        </p>
                                    </div>
                                </>
                            )}
                        </div>
                    </aside>
                </section>
            </main>
        </>
    );
}

function SummaryRow({ label, value }) {
    return (
        <div className="flex items-center justify-between gap-4">
            <span className="text-slate-500">{label}</span>
            <span className="font-black text-slate-950">{value}</span>
        </div>
    );
}
