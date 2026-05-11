import { Head, Link } from '@inertiajs/react';
import StoreNavbar from '@/Components/StoreNavbar';
import AdPlacement from '@/Components/Ads/AdPlacement';
import StoreFooter from '@/Components/StoreFooter';
import CookieBanner from '@/Components/CookieBanner';
import AdSlot from '@/Components/AdSlot';

export default function Index({ products = [] }) {
    return (
        <>
            <Head title="Shop - Trailblazer Sports Shoes" />

            <main className="min-h-screen bg-zinc-950 text-white">
                <StoreNavbar />

                <section className="mx-auto max-w-7xl px-4 py-10 pt-28 sm:px-6 lg:px-8">
                    <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <p className="text-xs uppercase tracking-[0.35em] text-zinc-500">
                                Trailblazer store
                            </p>

                            <h1 className="mt-4 text-4xl font-black sm:text-5xl">
                                Shop products
                            </h1>

                            <p className="mt-4 max-w-2xl text-zinc-400">
                                Sports products imported from CJdropshipping and managed locally.
                            </p>
                        </div>

                        <Link
                            href="/cart"
                            className="rounded-2xl border border-zinc-700 px-6 py-3 text-center font-bold hover:border-white"
                        >
                            View cart
                        </Link>
                    </div>

                    <AdSlot className="mt-8" />

                    <AdPlacement className="mt-10" />

                    {products.length === 0 ? (
                        <div className="mt-10 rounded-3xl border border-zinc-800 bg-zinc-900 p-10 text-center">
                            <h2 className="text-2xl font-black">No products available.</h2>

                            <p className="mt-3 text-zinc-400">
                                Import products from CJ or activate existing products in the admin dashboard.
                            </p>
                        </div>
                    ) : (
                        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {products.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    )}
                </section>
                            <StoreFooter />
                <CookieBanner />
            </main>
        </>
    );
}

function ProductCard({ product }) {
    const image = product.image_url || product.image || product.image_path || '';
    const price = Number(product.price || 0).toFixed(2);

    return (
        <div className="overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900">
            <Link href={`/products/${product.slug}`} className="block">
                <div className="aspect-[4/3] bg-white">
                    {image ? (
                        <img
                            src={image}
                            alt={product.name}
                            className="h-full w-full object-contain p-4"
                            loading="lazy"
                        />
                    ) : (
                        <div className="flex h-full w-full items-center justify-center text-zinc-600">
                            No image
                        </div>
                    )}
                </div>

                <div className="p-5">
                    <div className="flex items-start justify-between gap-4">
                        <div>
                            <h2 className="line-clamp-2 text-lg font-black">
                                {product.name}
                            </h2>

                            <p className="mt-2 text-sm text-zinc-500">
                                Stock: {product.stock}
                            </p>

                            {product.source === 'cj' && (
                                <p className="mt-2 w-fit rounded-full border border-zinc-700 px-3 py-1 text-xs text-zinc-400">
                                    CJ product
                                </p>
                            )}
                        </div>

                        <p className="text-xl font-black">${price}</p>
                    </div>
                </div>
            </Link>
        </div>
    );
}
