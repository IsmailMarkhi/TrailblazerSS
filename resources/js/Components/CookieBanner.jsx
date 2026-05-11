import { useEffect, useState } from 'react';

export default function CookieBanner() {
    const [show, setShow] = useState(false);

    useEffect(() => {
        setShow(localStorage.getItem('trailblazer_cookies') !== 'accepted');
    }, []);

    const accept = () => {
        localStorage.setItem('trailblazer_cookies', 'accepted');
        localStorage.setItem('trailblazer_locale', navigator.language || 'en-US');
        setShow(false);
    };

    if (!show) return null;

    return (
        <div className="fixed bottom-4 left-4 right-4 z-[9999] mx-auto max-w-3xl rounded-3xl border border-lime-500/20 bg-black/95 p-5 text-white shadow-2xl backdrop-blur-xl">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <p className="font-black">Cookies & smart preferences</p>
                    <p className="mt-1 text-sm text-zinc-400">
                        We use cookies to remember your cart, preferences, and improve your shopping experience.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={accept}
                    className="rounded-2xl bg-lime-400 px-6 py-3 font-black text-black hover:bg-lime-300"
                >
                    Accept cookies
                </button>
            </div>
        </div>
    );
}
