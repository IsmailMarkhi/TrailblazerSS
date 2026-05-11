import { Head, Link, router } from '@inertiajs/react';

export default function Index({ products }) {
    const productList = products?.data || [];

    const remove = (product) => {
        if (!confirm(`Delete ${product.name}?`)) return;
        router.delete(`/admin/products/${product.id}`);
    };

    return (
        <>
            <Head title="Admin Products - Trailblazer" />

            <main className="min-h-screen bg-zinc-950 text-white">
                <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                    <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <p className="text-xs uppercase tracking-[0.35em] text-zinc-500">
                                Admin products
                            </p>

                            <h1 className="mt-4 text-4xl font-black sm:text-5xl">
                                Product management
                            </h1>

                            <p className="mt-4 text-zinc-400">
                                Create, update, disable, and manage store products.
                            </p>
                        </div>

                        <div className="flex flex-col gap-3 sm:flex-row">
                            <Link
                                href="/admin"
                                className="rounded-2xl border border-zinc-700 px-6 py-3 text-center font-bold hover:border-white"
                            >
                                Admin dashboard
                            </Link>

                            <Link
                                href="/admin/products/create"
                                className="rounded-2xl bg-white px-6 py-3 text-center font-bold text-black hover:bg-zinc-200"
                            >
                                Add product
                            </Link>
                        </div>
                    </div>

                    <div className="mt-10 rounded-3xl border border-zinc-800 bg-zinc-900">
                        {productList.length === 0 ? (
                            <div className="p-8 text-zinc-400">
                                No products found.
                            </div>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full min-w-[900px] text-left">
                                    <thead className="border-b border-zinc-800 text-xs uppercase tracking-[0.2em] text-zinc-500">
                                        <tr>
                                            <th className="px-6 py-5">Product</th>
                                            <th className="px-6 py-5">Price</th>
                                            <th className="px-6 py-5">Stock</th>
                                            <th className="px-6 py-5">Status</th>
                                            <th className="px-6 py-5">Actions</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {productList.map((product) => (
                                            <tr key={product.id} className="border-b border-zinc-800 last:border-b-0">
                                                <td className="px-6 py-5">
                                                    <div className="flex items-center gap-4">
                                                        <div className="h-16 w-16 overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950">
                                                            {product.image_url ? (
                                                                <img
                                                                    src={product.image_url}
                                                                    alt={product.name}
                                                                    className="h-full w-full object-cover"
                                                                />
                                                            ) : (
                                                                <div className="flex h-full w-full items-center justify-center text-xs text-zinc-500">
                                                                    No image
                                                                </div>
                                                            )}
                                                        </div>

                                                        <div>
                                                            <h3 className="font-bold">{product.name}</h3>
                                                            <p className="mt-1 text-sm text-zinc-500">{product.slug}</p>
                                                        </div>
                                                    </div>
                                                </td>

                                                <td className="px-6 py-5 font-bold">
                                                    ${product.price}
                                                </td>

                                                <td className="px-6 py-5">
                                                    {product.stock}
                                                </td>

                                                <td className="px-6 py-5">
                                                    <span className="rounded-full border border-zinc-700 px-3 py-1 text-sm">
                                                        {product.is_active ? 'active' : 'disabled'}
                                                    </span>
                                                </td>

                                                <td className="px-6 py-5">
                                                    <div className="flex gap-3">
                                                        <Link
                                                            href={`/admin/products/${product.id}/edit`}
                                                            className="rounded-xl bg-white px-4 py-2 text-sm font-bold text-black hover:bg-zinc-200"
                                                        >
                                                            Edit
                                                        </Link>

                                                        <button
                                                            type="button"
                                                            onClick={() => remove(product)}
                                                            className="rounded-xl border border-red-900 px-4 py-2 text-sm font-bold text-red-400 hover:border-red-400"
                                                        >
                                                            Delete
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </section>
            </main>
        </>
    );
}
