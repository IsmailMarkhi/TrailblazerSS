import { useEffect, useState } from 'react';
import { usePage } from '@inertiajs/react';

export default function Toast() {
    const { flash } = usePage().props;
    const [message, setMessage] = useState(null);

    useEffect(() => {
        if (flash?.success) {
            setMessage({ type: 'success', text: flash.success });
        } else if (flash?.error) {
            setMessage({ type: 'error', text: flash.error });
        } else if (flash?.warning) {
            setMessage({ type: 'warning', text: flash.warning });
        }
    }, [flash?.success, flash?.error, flash?.warning]);

    useEffect(() => {
        if (!message) return;

        const timer = setTimeout(() => setMessage(null), 3500);

        return () => clearTimeout(timer);
    }, [message]);

    if (!message) return null;

    const styles = {
        success: 'border-emerald-800 bg-emerald-950/95 text-emerald-200',
        error: 'border-red-800 bg-red-950/95 text-red-200',
        warning: 'border-yellow-800 bg-yellow-950/95 text-yellow-200',
    };

    return (
        <div className="fixed right-4 top-24 z-[10000] w-[calc(100%-2rem)] max-w-sm">
            <div className={`rounded-2xl border p-4 shadow-2xl backdrop-blur-xl ${styles[message.type]}`}>
                <div className="flex items-start justify-between gap-4">
                    <p className="text-sm font-bold">
                        {message.text}
                    </p>

                    <button
                        type="button"
                        onClick={() => setMessage(null)}
                        className="text-lg leading-none opacity-70 hover:opacity-100"
                    >
                        ×
                    </button>
                </div>
            </div>
        </div>
    );
}
