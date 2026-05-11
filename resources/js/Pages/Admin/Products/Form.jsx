import { Head, Link, useForm } from '@inertiajs/react';

export default function Form({ product = null }) {
    const isEdit = Boolean(product);

    const { data, setData, post, patch, processing, errors } = useForm({
        name: product?.name || '',
        description: product?.description || '',
        price: product?.price || '',
        stock: product?.stock ?? 0,
        image_url: product?.image_url || '',
        is_active: product?.is_active ?? true,
    });

    const submit = (e) => {
        e.preventDefault();

        if (isEdit) {
            patch(`/admin/products/${product.id}`);
            return;
        }

        post('/admin/products');
    };

    return (
        <>
            <Head title={isEdit ? 'Edit Product - Trailblazer' : 'Add Product - Trailblazer'} />

            <main className="min-h-screen bg-zinc-950 text-white">
                <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
                    <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <Link
                                href="/admin/products"
                                className="text-sm font-semibold text-zinc-400 hover:text-white"
                            >
                                ← Back to products
                            </Link>

                            <p className="mt-8 text-xs uppercase tracking-[0.35em] text-zinc-500">
                                Admin product
                            </p>

                            <h1 className="mt-4 text-4xl font-black sm:text-5xl">
                                {isEdit ? 'Edit product' : 'Add product'}
                            </h1>
                        </div>
                    </div>

                    <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_320px]">
                        <form
                            onSubmit={submit}
                            className="rounded-3xl border border-zinc-800 bg-zinc-900 p-5 sm:p-8"
                        >
                            <div className="grid gap-5">
                                <Field
                                    label="Product name"
                                    value={data.name}
                                    onChange={(value) => setData('name', value)}
                                    error={errors.name}
                                    placeholder="Trailblazer Grip Socks"
                                />

                                <div>
                                    <label className="text-sm font-bold text-zinc-300">
                                        Description
                                    </label>

                                    <textarea
                                        value={data.description}
                                        onChange={(e) => setData('description', e.target.value)}
                                        rows="5"
                                        className="mt-2 w-full rounded-2xl border border-zinc-800 bg-zinc-950 px-4 py-4 text-white outline-none placeholder:text-zinc-600 focus:border-white"
                                        placeholder="Describe the product..."
                                    />

                                    {errors.description && (
                                        <p className="mt-2 text-sm text-red-400">{errors.description}</p>
                                    )}
                                </div>

                                <div className="grid gap-5 sm:grid-cols-2">
                                    <Field
                                        label="Price"
                                        type="number"
                                        value={data.price}
                                        onChange={(value) => setData('price', value)}
                                        error={errors.price}
                                        placeholder="9.99"
                                    />

                                    <Field
                                        label="Stock"
                                        type="number"
                                        value={data.stock}
                                        onChange={(value) => setData('stock', value)}
                                        error={errors.stock}
                                        placeholder="100"
                                    />
                                </div>

                                <Field
                                    label="Image URL"
                                    value={data.image_url}
                                    onChange={(value) => setData('image_url', value)}
                                    error={errors.image_url}
                                    placeholder="https://..."
                                />

                                <label className="flex items-center gap-3 text-sm text-zinc-300">
                                    <input
                                        type="checkbox"
                                        checked={data.is_active}
                                        onChange={(e) => setData('is_active', e.target.checked)}
                                        className="h-4 w-4"
                                    />
                                    Product active
                                </label>
                            </div>

                            <button
                                type="submit"
                                disabled={processing}
                                className="mt-8 w-full rounded-2xl bg-white px-6 py-4 font-black text-black hover:bg-zinc-200 disabled:opacity-60 sm:w-auto"
                            >
                                {processing ? 'Saving...' : isEdit ? 'Save product' : 'Create product'}
                            </button>
                        </form>

                        <aside className="h-fit rounded-3xl border border-zinc-800 bg-zinc-900 p-6">
                            <p className="text-xs uppercase tracking-[0.25em] text-zinc-500">
                                Preview
                            </p>

                            <div className="mt-5 overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-950">
                                <div className="aspect-square bg-zinc-900">
                                    {data.image_url ? (
                                        <img
                                            src={data.image_url}
                                            alt={data.name}
                                            className="h-full w-full object-cover"
                                        />
                                    ) : (
                                        <div className="flex h-full w-full items-center justify-center text-zinc-600">
                                            Product image
                                        </div>
                                    )}
                                </div>

                                <div className="p-5">
                                    <h2 className="text-xl font-black">
                                        {data.name || 'Product name'}
                                    </h2>

                                    <p className="mt-2 text-sm text-zinc-400">
                                        Stock: {data.stock}
                                    </p>

                                    <p className="mt-4 text-2xl font-black">
                                        ${data.price || '0.00'}
                                    </p>
                                </div>
                            </div>
                        </aside>
                    </div>
                </section>
            </main>
        </>
    );
}

function Field({ label, value, onChange, error, placeholder = '', type = 'text' }) {
    return (
        <div>
            <label className="text-sm font-bold text-zinc-300">
                {label}
            </label>

            <input
                type={type}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="mt-2 w-full rounded-2xl border border-zinc-800 bg-zinc-950 px-4 py-4 text-white outline-none placeholder:text-zinc-600 focus:border-white"
                placeholder={placeholder}
                step={type === 'number' ? '0.01' : undefined}
            />

            {error && (
                <p className="mt-2 text-sm text-red-400">
                    {error}
                </p>
            )}
        </div>
    );
}
