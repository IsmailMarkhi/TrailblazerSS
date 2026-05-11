import { Head, Link, router } from '@inertiajs/react';
import StoreNavbar from '@/Components/StoreNavbar';

export default function Index({
    items = [],
    subtotal = '0.00',
    shipping = '0.00',
    total = '0.00',
}) {
    const updateQuantity = (itemId, quantity) => {
        const nextQuantity = Math.max(1, Number(quantity || 1));

        router.patch(
            `/cart/items/${itemId}`,
            { quantity: nextQuantity },
            { preserveScroll: true },
        );
    };

    const removeItem = (itemId) => {
        router.delete(`/cart/items/${itemId}`, {
            preserveScroll: true,
        });
    };

    return (
        <>
            <Head title="Cart - Trailblazer Sports Shoes" />

            <main className="min-h-screen bg-zinc-950 text-white">
                <StoreNavbar />

                <section className="mx-auto max-w-7xl px-4 py-10 pt-28 sm:px-6 lg:px-8">
                    <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <p className="text-xs uppercase tracking-[0.35em] text-zinc-500">
                                Shopping cart
                            </p>

                            <h1 className="mt-4 text-4xl font-black sm:text-5xl">
                                Your cart
                            </h1>

                            <p className="mt-4 max-w-2xl text-zinc-400">
                                Review your selected products before checkout.
                            </p>
                        </div>

                        <Link
                            href="/shop"
                            className="rounded-2xl border border-zinc-700 px-6 py-3 text-center font-bold hover:border-white"
                        >
                            Continue shopping
                        </Link>
                    </div>

                    {items.length === 0 ? (
                        <div className="mt-10 rounded-3xl border border-zinc-800 bg-zinc-900 p-10 text-center">
                            <h2 className="text-2xl font-black">
                                Your cart is empty.
                            </h2>

                            <p className="mt-3 text-zinc-400">
                                Add products from the shop to start your order.
                            </p>

                            <Link
                                href="/shop"
                                className="mt-6 inline-block rounded-2xl bg-white px-7 py-4 font-black text-black hover:bg-zinc-200"
                            >
                                Shop products
                            </Link>
                        </div>
                    ) : (
                        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_380px]">
                            <div className="space-y-5">
                                {items.map((item) => (
                                    <CartItem
                                        key={item.id}
                                        item={item}
                                        onUpdate={updateQuantity}
                                        onRemove={removeItem}
                                    />
                                ))}
                            </div>

                            <aside className="h-fit rounded-3xl border border-zinc-800 bg-zinc-900 p-6">
                                <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">
                                    Order summary
                                </p>

                                <div className="mt-6 space-y-4">
                                    <SummaryRow label="Subtotal" value={`$${subtotal}`} />
                                    <SummaryRow label="Shipping" value={`$${shipping}`} />

                                    <div className="border-t border-zinc-800 pt-4">
                                        <SummaryRow
                                            label="Total"
                                            value={`$${total}`}
                                            strong
                                        />
                                    </div>
                                </div>

                                <a
                                    href="/checkout"
                                    className="mt-8 block rounded-2xl bg-white px-6 py-4 text-center font-black text-black hover:bg-zinc-200"
                                >
                                    Checkout
                                </a>

                                <p className="mt-4 text-sm text-zinc-500">
                                    Checkout requires a verified account.
                                </p>
                            </aside>
                        </div>
                    )}
                </section>
            </main>
        </>
    );
}

function CartItem({ item, onUpdate, onRemove }) {
    const product = item.product || {};
    const image = product.image_url || product.image || product.image_path || '';
    const price = Number(product.price || 0).toFixed(2);
    const total = Number(item.total || Number(price) * Number(item.quantity || 1)).toFixed(2);

    return (
        <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-5">
            <div className="grid gap-5 sm:grid-cols-[140px_1fr]">
                <Link
                    href={product.slug ? `/products/${product.slug}` : '/shop'}
                    className="aspect-square overflow-hidden rounded-2xl bg-zinc-950"
                >
                    {image ? (
                        <img
                            src={image}
                            alt={product.name || 'Product'}
                            className="h-full w-full object-cover"
                            loading="lazy"
                        />
                    ) : (
                        <div className="flex h-full w-full items-center justify-center text-zinc-600">
                            No image
                        </div>
                    )}
                </Link>

                <div className="flex flex-col justify-between gap-5">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                            <Link
                                href={product.slug ? `/products/${product.slug}` : '/shop'}
                                className="text-xl font-black hover:text-zinc-300"
                            >
                                {product.name || 'Product'}
                            </Link>

                            <p className="mt-2 text-sm text-zinc-500">
                                Unit price: ${price}
                            </p>

                            {product.stock !== undefined && (
                                <p className="mt-1 text-sm text-zinc-500">
                                    Stock: {product.stock}
                                </p>
                            )}
                        </div>

                        <p className="text-2xl font-black">
                            ${total}
                        </p>
                    </div>

                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-center gap-3">
                            <label className="text-sm font-bold text-zinc-400">
                                Quantity
                            </label>

                            <input
                                type="number"
                                min="1"
                                max={product.stock || undefined}
                                value={item.quantity}
                                onChange={(e) => onUpdate(item.id, e.target.value)}
                                className="w-24 rounded-2xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-white outline-none focus:border-white"
                            />
                        </div>

                        <button
                            type="button"
                            onClick={() => onRemove(item.id)}
                            className="rounded-2xl border border-red-900 px-5 py-3 text-sm font-bold text-red-400 hover:border-red-400"
                        >
                            Remove
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

function SummaryRow({ label, value, strong = false }) {
    return (
        <div className="flex items-center justify-between gap-4">
            <span className={strong ? 'text-lg font-black' : 'text-zinc-400'}>
                {label}
            </span>

            <span className={strong ? 'text-2xl font-black' : 'font-bold'}>
                {value}
            </span>
        </div>
    );
}
