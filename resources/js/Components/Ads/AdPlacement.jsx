import { usePage } from '@inertiajs/react';

export default function AdPlacement({
    title = 'Sponsored',
    label = 'AD',
    className = '',
}) {
    const { ads = {} } = usePage().props;

    if (!ads.enabled) return null;

    return (
        <section className={`rounded-3xl border border-zinc-800 bg-zinc-900/70 p-5 ${className}`}>
            <div className="mb-4 flex items-center justify-between gap-4">
                <p className="text-xs font-black uppercase tracking-[0.35em] text-zinc-500">
                    {title}
                </p>

                <span className="rounded-full border border-zinc-700 px-3 py-1 text-[10px] font-black text-zinc-500">
                    {label}
                </span>
            </div>

            <div
                id={ads.pushpopup_zone_id || 'pushpopup-ad-placement'}
                className="flex min-h-[120px] items-center justify-center rounded-2xl border border-dashed border-zinc-800 bg-black/40 text-sm text-zinc-600"
            >
                PushPopup ad placement
            </div>
        </section>
    );
}
