export default function OrderJourneyTracker({ status = 'paid' }) {
    const steps = [
        ['paid', 'Payment Confirmed'],
        ['processing', 'Processing'],
        ['shipped', 'Shipped'],
        ['out_for_delivery', 'Out for Delivery'],
        ['delivered', 'Delivered'],
    ];

    const aliases = {
        preparing: 'processing',
    };

    const normalized = aliases[status] || status;
    const activeIndex = Math.max(0, steps.findIndex(([key]) => key === normalized));

    return (
        <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6">
            <p className="text-xs font-black uppercase tracking-[0.25em] text-zinc-500">
                Order journey
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-5">
                {steps.map(([key, label], index) => {
                    const active = index <= activeIndex;

                    return (
                        <div key={key} className="relative">
                            <div className={`rounded-2xl border p-4 ${active ? 'border-lime-500 bg-lime-500/10 text-lime-300' : 'border-zinc-800 bg-zinc-950 text-zinc-500'}`}>
                                <div className={`grid h-9 w-9 place-items-center rounded-full text-sm font-black ${active ? 'bg-lime-400 text-black' : 'bg-zinc-800 text-zinc-500'}`}>
                                    {index + 1}
                                </div>

                                <p className="mt-3 text-sm font-black">{label}</p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
