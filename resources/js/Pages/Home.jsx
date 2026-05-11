import { Head, Link } from '@inertiajs/react';
import StoreNavbar from '@/Components/StoreNavbar';
import StoreFooter from '@/Components/StoreFooter';
import CookieBanner from '@/Components/CookieBanner';

export default function Home({ featuredProducts = [] }) {
    return (
        <>
            <Head title="Trailblazer Sports Shoes" />

            <main className="min-h-screen bg-zinc-950 text-white">
                <StoreNavbar />

                <section className="mx-auto max-w-7xl px-4 py-12 pt-28 sm:px-6 lg:px-8">
                    <div className="grid min-h-[70vh] items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
                        <div>
                            <p className="text-xs uppercase tracking-[0.35em] text-zinc-500">
                                Trailblazer Store
                            </p>

                            <h1 className="mt-6 max-w-4xl text-5xl font-black leading-tight sm:text-6xl lg:text-7xl">
                                Care, comfort and performance for your sports shoes.
                            </h1>

                            <p className="mt-8 max-w-3xl text-lg leading-8 text-zinc-400">
                                Affordable football and training accessories for players who want better grip,
                                cleaner shoes, and more confidence.
                            </p>

                            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                                <Link
                                    href="/shop"
                                    className="rounded-2xl bg-white px-7 py-4 text-center font-black text-black hover:bg-zinc-200"
                                >
                                    Shop now
                                </Link>

                                <Link
                                    href="/track-order"
                                    className="rounded-2xl border border-zinc-700 px-7 py-4 text-center font-black hover:border-white"
                                >
                                    Track order
                                </Link>
                            </div>
                        </div>

                        <div className="rounded-[2rem] border border-zinc-800 bg-zinc-900 p-4">
                            {featuredProducts[0] ? (
                                <ProductImage product={featuredProducts[0]} />
                            ) : (
                                <EmptyImage large />
                            )}
                        </div>
                    </div>

                    <section className="mt-16">
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                            <div>
                                <p className="text-xs uppercase tracking-[0.35em] text-zinc-500">
                                    Featured products
                                </p>

                                <h2 className="mt-3 text-3xl font-black sm:text-4xl">
                                    Latest store picks
                                </h2>
                            </div>

                            <Link
                                href="/shop"
                                className="rounded-2xl border border-zinc-700 px-6 py-3 text-center font-bold hover:border-white"
                            >
                                View all
                            </Link>
                        </div>

                        {featuredProducts.length === 0 ? (
                            <div className="mt-8 rounded-3xl border border-zinc-800 bg-zinc-900 p-10 text-center">
                                <h3 className="text-2xl font-black">No products available.</h3>

                                <p className="mt-3 text-zinc-400">
                                    Import products from CJ and activate them in the admin dashboard.
                                </p>
                            </div>
                        ) : (
                            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                                {featuredProducts.map((product) => (
                                    <ProductCard key={product.id} product={product} />
                                ))}
                            </div>
                        )}
                    </section>
                </section>
                            <StoreFooter />
                <CookieBanner />
            </main>
        </>
    );
}

function ProductCard({ product }) {
    const image = getProductImage(product);
    const price = Number(product.price || 0).toFixed(2);

    return (
        <Link
            href={`/products/${product.slug}`}
            className="group overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900 hover:border-white"
        >
            <div className="aspect-square bg-zinc-950">
                {image ? (
                    <img
                        src={image}
                        alt={product.name}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        loading="lazy"
                    />
                ) : (
                    <EmptyImage />
                )}
            </div>

            <div className="p-5">
                <h3 className="line-clamp-2 text-lg font-black">{product.name}</h3>

                <div className="mt-4 flex items-center justify-between gap-4">
                    <p className="text-2xl font-black">${price}</p>

                    {product.source === 'cj' && (
                        <span className="rounded-full border border-zinc-700 px-3 py-1 text-xs text-zinc-400">
                            CJ
                        </span>
                    )}
                </div>
            </div>
        </Link>
    );
}

function ProductImage({ product }) {
    const image = getProductImage(product);

    if (!image) {
        return <EmptyImage large />;
    }

    return (
        <div className="aspect-square overflow-hidden rounded-[1.5rem] bg-zinc-950">
            <img
                src={image}
                alt={product.name}
                className="h-full w-full object-cover"
            />
        </div>
    );
}

function EmptyImage({ large = false }) {
    return (
        <div
            className={`flex aspect-square items-center justify-center rounded-[1.5rem] bg-zinc-800 text-zinc-500 ${
                large ? 'text-lg' : 'text-sm'
            }`}
        >
            Product Image
        </div>
    );
}

function getProductImage(product) {
    return product.image_url || product.image || product.image_path || '';
}
