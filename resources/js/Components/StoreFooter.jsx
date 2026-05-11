import { Link } from '@inertiajs/react';

export default function StoreFooter() {
    return (
        <footer className="border-t border-lime-500/10 bg-black text-white">
            <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4 lg:px-8">
                <div className="md:col-span-1">
                    <div className="flex items-center gap-3">
                        <div className="grid h-14 w-14 place-items-center overflow-hidden rounded-2xl border border-lime-500/30 bg-black shadow-[0_0_24px_rgba(57,255,20,.25)]">
                            <img src="/brand/trailblazer-logo.png" alt="Trailblazer" className="h-full w-full object-contain p-1.5" />
                        </div>

                        <div>
                            <p className="text-xl font-black">Trailblazer</p>
                            <p className="text-xs text-lime-400">Premium Quality at Low Prices</p>
                        </div>
                    </div>

                    <p className="mt-5 text-sm leading-6 text-zinc-400">
                        Elite football-inspired store built for speed, comfort, and low-price discovery.
                    </p>

                    <p className="mt-5 text-sm font-black tracking-wide text-lime-400">
                        Founded by ISMAILMARKHI
                    </p>
                </div>

                <FooterCol title="Customer Support" links={[
                    ['Track order', '/track-order'],
                    ['Contact', '/contact'],
                    ['Cart', '/cart'],
                    ['Dashboard', '/dashboard'],
                ]} />

                <FooterCol title="Quick Links" links={[
                    ['Home', '/'],
                    ['Shop', '/shop'],
                    ['Profile', '/profile'],
                    ['Checkout', '/checkout'],
                ]} />

                <div>
                    <p className="text-sm font-black uppercase tracking-[0.25em] text-zinc-500">Social Media</p>
                    <div className="mt-5 grid gap-3 text-sm text-zinc-400">
                        <a href="#" className="hover:text-lime-400">Instagram</a>
                        <a href="#" className="hover:text-lime-400">TikTok</a>
                        <a href="#" className="hover:text-lime-400">YouTube</a>
                        <a href="#" className="hover:text-lime-400">GitHub</a>
                    </div>
                </div>
            </div>

            <div className="border-t border-zinc-900 px-4 py-5 text-center text-xs text-zinc-600">
                © {new Date().getFullYear()} Trailblazer. Lead. Perform. Inspire.
            </div>
        </footer>
    );
}

function FooterCol({ title, links }) {
    return (
        <div>
            <p className="text-sm font-black uppercase tracking-[0.25em] text-zinc-500">{title}</p>
            <div className="mt-5 grid gap-3 text-sm text-zinc-400">
                {links.map(([label, href]) => (
                    <Link key={href} href={href} className="hover:text-lime-400">
                        {label}
                    </Link>
                ))}
            </div>
        </div>
    );
}
