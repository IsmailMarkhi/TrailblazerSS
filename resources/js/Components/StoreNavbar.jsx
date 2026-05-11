import { Link, router, usePage } from '@inertiajs/react';
import { useState } from 'react';

export default function StoreNavbar() {
    const [open, setOpen] = useState(false);
    const { auth = {}, cartCount = 0 } = usePage().props;
    const user = auth?.user;

    const logout = () => router.post('/logout');

    const nav = [
        { label: 'Home', href: '/' },
        { label: 'Shop', href: '/shop' },
        { label: 'Track order', href: '/track-order' },
        { label: 'Cart', href: '/cart', badge: cartCount },
    ];

    return (
        <header className="fixed left-0 top-0 z-[9990] w-full border-b border-lime-500/10 bg-black/90 text-white backdrop-blur-xl">
            <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                <Link href="/" className="flex items-center gap-3">
                    <div className="grid h-14 w-14 place-items-center overflow-hidden rounded-2xl border border-lime-500/30 bg-black shadow-[0_0_24px_rgba(57,255,20,.25)]">
                        <img
                            src="/brand/trailblazer-logo.png"
                            alt="Trailblazer logo"
                            className="h-full w-full object-contain p-1.5"
                        />
                    </div>

                    <div>
                        <p className="text-lg font-black tracking-tight">Trailblazer</p>
                        <p className="text-xs text-zinc-400">Sports store</p>
                    </div>
                </Link>

                <div className="hidden items-center gap-8 lg:flex">
                    {nav.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className="relative text-sm font-black text-zinc-300 transition hover:text-lime-400"
                        >
                            {item.label}

                            {Number(item.badge || 0) > 0 && (
                                <span className="absolute -right-4 -top-3 grid h-5 w-5 place-items-center rounded-full bg-lime-400 text-[11px] font-black text-black">
                                    {item.badge}
                                </span>
                            )}
                        </Link>
                    ))}
                </div>

                <div className="hidden items-center gap-3 lg:flex">
                    {user ? (
                        <>
                            <Link href="/profile" className="group">
                                <div className="grid h-12 w-12 place-items-center overflow-hidden rounded-full border border-zinc-800 bg-zinc-900 text-sm font-black group-hover:border-lime-400">
                                    {user.avatar_url ? (
                                        <img src={user.avatar_url} alt={user.name} className="h-full w-full object-cover" />
                                    ) : (
                                        user.name?.slice(0, 2)?.toUpperCase() || 'U'
                                    )}
                                </div>
                            </Link>

                            <Link href="/dashboard" className="rounded-2xl border border-zinc-700 px-5 py-3 text-sm font-black hover:border-lime-400 hover:text-lime-400">
                                Dashboard
                            </Link>

                            <button type="button" onClick={logout} className="rounded-2xl border border-red-900 px-5 py-3 text-sm font-black text-red-400 hover:border-red-500">
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link href="/login" className="rounded-2xl border border-zinc-700 px-5 py-3 text-sm font-black hover:border-lime-400">
                                Login
                            </Link>

                            <Link href="/register" className="rounded-2xl bg-lime-400 px-5 py-3 text-sm font-black text-black hover:bg-lime-300">
                                Create account
                            </Link>
                        </>
                    )}
                </div>

                <button
                    type="button"
                    onClick={() => setOpen((v) => !v)}
                    className="grid h-11 w-11 place-items-center rounded-2xl border border-zinc-800 lg:hidden"
                    aria-label="Open menu"
                >
                    <span className="text-2xl leading-none">{open ? '×' : '☰'}</span>
                </button>
            </nav>

            {open && (
                <div className="border-t border-zinc-900 bg-black px-4 py-4 lg:hidden">
                    <div className="mx-auto grid max-w-7xl gap-2">
                        {nav.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setOpen(false)}
                                className="flex items-center justify-between rounded-2xl border border-zinc-900 bg-zinc-950 px-4 py-4 font-black"
                            >
                                <span>{item.label}</span>
                                {Number(item.badge || 0) > 0 && (
                                    <span className="grid h-6 w-6 place-items-center rounded-full bg-lime-400 text-xs text-black">
                                        {item.badge}
                                    </span>
                                )}
                            </Link>
                        ))}

                        {user ? (
                            <>
                                <Link href="/profile" onClick={() => setOpen(false)} className="rounded-2xl border border-zinc-900 bg-zinc-950 px-4 py-4 font-black">
                                    Profile
                                </Link>

                                <Link href="/dashboard" onClick={() => setOpen(false)} className="rounded-2xl border border-zinc-900 bg-zinc-950 px-4 py-4 font-black">
                                    Dashboard
                                </Link>

                                <button type="button" onClick={logout} className="rounded-2xl border border-red-900 px-4 py-4 text-left font-black text-red-400">
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link href="/login" onClick={() => setOpen(false)} className="rounded-2xl border border-zinc-900 bg-zinc-950 px-4 py-4 font-black">
                                    Login
                                </Link>

                                <Link href="/auth/google" className="rounded-2xl bg-white px-4 py-4 text-center font-black text-black">
                                    Continue with Google
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            )}
        </header>
    );
}
