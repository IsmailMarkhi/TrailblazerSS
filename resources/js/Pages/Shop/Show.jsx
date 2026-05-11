import { Head, Link, router, useForm } from '@inertiajs/react';
import StoreNavbar from '@/Components/StoreNavbar';

export default function Show({ product }) {
    const image = product.image_url || product.image || product.image_path || '';
    const price = Number(product.price || 0).toFixed(2);

    const { data, setData, post, processing, errors } = useForm({
        quantity: 1,
    });

    const addToCart = (e) => {
        e.preventDefault();

        post(`/cart/${product.slug}`, {
            preserveScroll: true,
            onSuccess: () => {
                router.visit('/cart');
            },
        });
    };

    return (
        <>
            <Head title={`${product.name} - Trailblazer`} />

            <main className="min-h-screen bg-zinc-950 text-white">
                <StoreNavbar />

                <section className="mx-auto max-w-7xl px-4 py-10 pt-28 sm:px-6 lg:px-8">
                    <Link
                        href="/shop"
                        className="text-sm font-semibold text-zinc-400 hover:text-white"
                    >
                        ← Back to shop
                    </Link>

                    <div className="mt-10 grid gap-10 lg:grid-cols-2">
                        <div className="overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900">
                            <div className="aspect-square bg-zinc-950">
                                {image ? (
                                    <img
                                        src={image}
                                        alt={product.name}
                                        className="h-full w-full object-cover"
                                    />
                                ) : (
                                    <div className="flex h-full w-full items-center justify-center text-zinc-600">
                                        No image
                                    </div>
                                )}
                            </div>
                        </div>

                        <div>
                            <p className="text-xs uppercase tracking-[0.35em] text-zinc-500">
                                Product details
                            </p>

                            <h1 className="mt-4 text-4xl font-black sm:text-5xl">
                                {product.name}
                            </h1>

                            <p className="mt-6 text-3xl font-black">${price}</p>

                            <p className="mt-4 text-zinc-400">
                                Stock available: {product.stock}
                            </p>

                            {product.source === 'cj' && (
                                <p className="mt-4 w-fit rounded-full border border-zinc-700 px-4 py-2 text-sm text-zinc-400">
                                    Imported from CJdropshipping
                                </p>
                            )}

                            <div className="mt-8 rounded-3xl border border-zinc-800 bg-zinc-900 p-6">
                                <h2 className="text-xl font-black">Description</h2>

                                <p className="mt-4 whitespace-pre-line text-zinc-400">
                                    {product.description || 'No description added yet.'}
                                </p>
                            </div>

                            <form onSubmit={addToCart} className="mt-8">
                                <label className="text-sm font-bold text-zinc-300">
                                    Quantity
                                </label>

                                <input
                                    type="number"
                                    min="1"
                                    max={product.stock}
                                    value={data.quantity}
                                    onChange={(e) => setData('quantity', e.target.value)}
                                    className="mt-2 w-32 rounded-2xl border border-zinc-800 bg-zinc-950 px-4 py-4 text-white outline-none focus:border-white"
                                />

                                {errors.quantity && (
                                    <p className="mt-2 text-sm text-red-400">
                                        {errors.quantity}
                                    </p>
                                )}

                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="mt-6 block w-full rounded-2xl bg-white px-6 py-4 font-black text-black hover:bg-zinc-200 disabled:opacity-60 sm:w-auto"
                                >
                                    {processing ? 'Adding...' : 'Add to cart'}
                                </button>
                            </form>
                        </div>
                    </div>
                </section>
            </main>
        </>
    );
}
