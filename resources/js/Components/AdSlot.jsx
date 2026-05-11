export default function AdSlot({ label = 'Sponsored', className = '' }) {
    return (
        <aside className={`rounded-3xl border border-zinc-800 bg-zinc-900/70 p-5 ${className}`}>
            <div className="flex items-center justify-between gap-4">
                <p className="text-xs uppercase tracking-[0.25em] text-zinc-500">
                    {label}
                </p>

                <span className="rounded-full border border-zinc-700 px-3 py-1 text-[10px] font-black uppercase text-zinc-500">
                    Ad
                </span>
            </div>

            <div className="mt-4 flex min-h-[120px] items-center justify-center rounded-2xl border border-dashed border-zinc-800 bg-zinc-950 text-center text-sm text-zinc-600">
                PushPopup ad placement
            </div>
        </aside>
    );
}
