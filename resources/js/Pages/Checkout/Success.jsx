import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';
import StoreNavbar from '@/Components/StoreNavbar';

export default function Success({
    order,
    storePaymentName = 'Trailblazer Store',
    paypalPaymentLink = '',
}) {
    const [showCancelConfirm, setShowCancelConfirm] = useState(false);
    const [cancelling, setCancelling] = useState(false);

    const total = Number(order.total || 0).toFixed(2);
    const reference = order.payment_reference || order.order_number;
    const canCancel = order.payment_status !== 'paid' && ['pending', 'cancelled'].includes(order.order_status);

    const cancelOrder = () => {
        setCancelling(true);

        router.patch(`/checkout/cancel/${order.id}`, {}, {
            preserveScroll: true,
            onFinish: () => setCancelling(false),
        });
    };

    return (
        <>
            <Head title="Payment receipt - Trailblazer" />

            <main className="min-h-screen bg-slate-50 text-slate-950">
                <StoreNavbar />

                <section className="mx-auto max-w-5xl px-4 py-10 pt-28 sm:px-6 lg:px-8">
                    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
                        <p className="text-xs font-black uppercase tracking-[0.35em] text-emerald-600">
                            Trailblazer receipt
                        </p>

                        <h1 className="mt-4 text-4xl font-black sm:text-5xl">
                            Complete your payment
                        </h1>

                        <p className="mt-4 max-w-3xl text-slate-500">
                            Your order is created and waiting for payment confirmation.
                        </p>

                        <div className="mt-8 grid gap-4 md:grid-cols-2">
                            <Info label="Store receiver" value={storePaymentName} />
                            <Info label="Order number" value={order.order_number} />
                            <Info label="Payment reference" value={reference} />
                            <Info label="Total" value={`$${total}`} />
                            <Info label="Payment method" value="PayPal / Visa / Mastercard" />
                            <Info label="Payment status" value={order.payment_status} />
                            <Info label="Order status" value={order.order_status} />
                            <Info label="Tracking ID" value={order.tracking_number || 'Not added yet'} />
                        </div>

                        <div className="mt-8 rounded-3xl border border-slate-200 bg-slate-50 p-6">
                            <h2 className="text-2xl font-black">Payment</h2>

                            <p className="mt-3 text-slate-600">
                                Amount: <strong className="text-slate-950">${total}</strong>
                            </p>

                            <p className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm font-bold text-amber-700">
                                Add this reference in PayPal note: {reference}
                            </p>

                            {paypalPaymentLink ? (
                                                                <div className="mt-6 max-w-xl rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
                                    <a
                                        href={paypalPaymentLink}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="block w-full rounded-md bg-[#ffc439] px-6 py-3.5 text-center text-lg font-black tracking-tight text-[#003087] hover:bg-[#f4b824]"
                                    >
                                        Pay<span className="text-[#0070ba]">Pal</span>
                                    </a>

                                    <a
                                        href={paypalPaymentLink}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="mt-3 flex w-full items-center justify-center gap-3 rounded-md bg-[#2f3336] px-6 py-3.5 text-center font-black text-white hover:bg-[#24282b]"
                                    >
                                        <span className="inline-block h-4 w-7 rounded-[2px] border-2 border-white/80" />
                                        Debit or Credit Card
                                    </a>

                                    <p className="mt-4 text-center text-xs italic text-slate-400">
                                        Powered by <span className="font-black not-italic text-[#003087]">Pay</span><span className="font-black not-italic text-[#0070ba]">Pal</span>
                                    </p>
                                </div>
                            ) : (
                                <p className="mt-4 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-bold text-red-700">
                                    PayPal payment link is not configured.
                                </p>
                            )}
                        </div>

                        <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-6">
                            <h2 className="text-2xl font-black">Tracking</h2>

                            {order.tracking_number ? (
                                <div className="mt-4">
                                    <p className="text-slate-500">Carrier: {order.tracking_carrier || 'Not specified'}</p>
                                    <p className="mt-2 text-xl font-black">{order.tracking_number}</p>
                                </div>
                            ) : (
                                <p className="mt-4 text-slate-500">
                                    Tracking number will appear here after payment confirmation and shipping preparation.
                                </p>
                            )}
                        </div>

                        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                            <Link href="/dashboard" className="rounded-2xl bg-slate-950 px-6 py-4 text-center font-black text-white hover:bg-slate-800">
                                Go to dashboard
                            </Link>

                            <Link href="/track-order" className="rounded-2xl border border-slate-200 px-6 py-4 text-center font-black hover:border-slate-950">
                                Track order
                            </Link>

                            <Link href="/shop" className="rounded-2xl border border-slate-200 px-6 py-4 text-center font-black hover:border-slate-950">
                                Continue shopping
                            </Link>

                            {canCancel && (
                                <button
                                    type="button"
                                    onClick={() => setShowCancelConfirm(true)}
                                    className="rounded-2xl border border-red-200 px-6 py-4 text-center font-black text-red-600 hover:border-red-500"
                                >
                                    Cancel order
                                </button>
                            )}
                        </div>
                    </div>
                </section>

                {showCancelConfirm && (
                    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 px-4 backdrop-blur-sm">
                        <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">
                            <h2 className="text-2xl font-black">Are you sure?</h2>

                            <p className="mt-3 text-sm leading-6 text-slate-500">
                                Are you sure you want to cancel this order? Payment will be marked as failed, order status will become cancelled, and your cart will stay saved.
                            </p>

                            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                                <button
                                    type="button"
                                    onClick={() => setShowCancelConfirm(false)}
                                    className="w-full rounded-2xl border border-slate-200 px-5 py-3 font-black hover:border-slate-950"
                                >
                                    Keep order
                                </button>

                                <button
                                    type="button"
                                    onClick={cancelOrder}
                                    disabled={cancelling}
                                    className="w-full rounded-2xl bg-red-600 px-5 py-3 font-black text-white hover:bg-red-500 disabled:opacity-60"
                                >
                                    {cancelling ? 'Cancelling...' : 'Yes, cancel'}
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </>
    );
}

function Info({ label, value }) {
    return (
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <p className="text-sm text-slate-500">{label}</p>
            <p className="mt-2 break-all text-xl font-black">{value}</p>
        </div>
    );
}
