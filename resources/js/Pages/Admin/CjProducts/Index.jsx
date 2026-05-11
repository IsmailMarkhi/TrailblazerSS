import { Head, Link, router, useForm } from '@inertiajs/react';

export default function Index({ keyword = '', results = null }) {
    const searchForm = useForm({
        keyword: keyword || '',
    });

    const importForm = useForm({
        cj_product_id: '',
        cj_sku: '',
        cj_variant_id: '',
        name: '',
        description: '',
        image_url: '',
        price: '',
        cost_price: '',
        stock: 0,
    });

    const products = extractProducts(results);

    const search = (e) => {
        e.preventDefault();

        router.get(
            '/admin/cj-products',
            {
                keyword: searchForm.data.keyword,
            },
            {
                preserveState: true,
                preserveScroll: true,
            },
        );
    };

    const prepareImport = (product) => {
        const normalized = normalizeProduct(product);

        if (!normalized.id) {
            alert('This CJ result does not contain a valid product ID.');
            return;
        }

        importForm.setData({
            cj_product_id: normalized.id,
            cj_sku: normalized.sku,
            cj_variant_id: normalized.variantId,
            name: normalized.name,
            description: normalized.description || normalized.name,
            image_url: normalized.image,
            price: normalized.price ? String(normalized.price) : '',
            cost_price: normalized.costPrice ? String(normalized.costPrice) : '',
            stock: normalized.stock,
        });

        window.scrollTo({
            top: document.body.scrollHeight,
            behavior: 'smooth',
        });
    };

    const submitImport = (e) => {
        e.preventDefault();

        importForm.post('/admin/cj-products/import', {
            preserveScroll: true,
        });
    };

    return (
        <>
            <Head title="CJ Products - Trailblazer" />

            <main className="min-h-screen bg-zinc-950 text-white">
                <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                    <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                        <div>
                            <Link
                                href="/admin"
                                className="text-sm font-semibold text-zinc-400 hover:text-white"
                            >
                                ← Back to admin
                            </Link>

                            <p className="mt-8 text-xs uppercase tracking-[0.35em] text-zinc-500">
                                CJdropshipping import
                            </p>

                            <h1 className="mt-4 text-4xl font-black sm:text-5xl">
                                Import real products
                            </h1>

                            <p className="mt-4 max-w-2xl text-zinc-400">
                                Search CJ products, import them locally, then edit title, description, price, stock, and visibility.
                            </p>
                        </div>

                        <Link
                            href="/admin/products"
                            className="rounded-2xl border border-zinc-700 px-6 py-3 text-center font-bold hover:border-white"
                        >
                            Local products
                        </Link>
                    </div>

                    <form
                        onSubmit={search}
                        className="mt-10 rounded-3xl border border-zinc-800 bg-zinc-900 p-5 sm:p-8"
                    >
                        <label className="text-sm font-bold text-zinc-300">
                            Search keyword
                        </label>

                        <div className="mt-3 flex flex-col gap-3 sm:flex-row">
                            <input
                                type="text"
                                value={searchForm.data.keyword}
                                onChange={(e) => searchForm.setData('keyword', e.target.value)}
                                className="w-full rounded-2xl border border-zinc-800 bg-zinc-950 px-4 py-4 text-white outline-none placeholder:text-zinc-600 focus:border-white"
                                placeholder="shoes, socks, football, running shoes..."
                            />

                            <button
                                type="submit"
                                disabled={searchForm.processing}
                                className="rounded-2xl bg-white px-8 py-4 font-black text-black hover:bg-zinc-200 disabled:opacity-60"
                            >
                                {searchForm.processing ? 'Searching...' : 'Search'}
                            </button>
                        </div>
                    </form>

                    {results && !results.success && (
                        <div className="mt-8 rounded-3xl border border-red-900 bg-red-950/30 p-6 text-red-300">
                            <p className="font-bold">
                                {results.message || 'CJ API request failed.'}
                            </p>

                            {results.status && (
                                <p className="mt-2 text-sm text-red-200">
                                    HTTP status: {results.status}
                                </p>
                            )}

                            {results.raw?.code && (
                                <p className="mt-2 text-sm text-red-200">
                                    CJ code: {results.raw.code}
                                </p>
                            )}

                            {results.raw?.requestId && (
                                <p className="mt-2 break-all text-xs text-red-200">
                                    Request ID: {results.raw.requestId}
                                </p>
                            )}
                        </div>
                    )}

                    {results && results.success && (
                        <div className="mt-10">
                            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                                <div>
                                    <h2 className="text-2xl font-black">
                                        Search results
                                    </h2>

                                    <p className="mt-2 text-sm text-zinc-500">
                                        Found {products.length} importable product{products.length === 1 ? '' : 's'}.
                                    </p>
                                </div>
                            </div>

                            {products.length === 0 ? (
                                <div className="mt-5 rounded-3xl border border-zinc-800 bg-zinc-900 p-8 text-zinc-400">
                                    No importable products found. CJ may have returned only category suggestions.
                                    Try a broader keyword like “shoes”, “socks”, “running”, or “football”.
                                </div>
                            ) : (
                                <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                                    {products.map((product, index) => {
                                        const normalized = normalizeProduct(product);

                                        return (
                                            <div
                                                key={normalized.id || index}
                                                className="rounded-3xl border border-zinc-800 bg-zinc-900 p-5"
                                            >
                                                <div className="aspect-square overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950">
                                                    {normalized.image ? (
                                                        <img
                                                            src={normalized.image}
                                                            alt={normalized.name}
                                                            className="h-full w-full object-cover"
                                                            loading="lazy"
                                                        />
                                                    ) : (
                                                        <div className="flex h-full w-full items-center justify-center text-zinc-600">
                                                            No image
                                                        </div>
                                                    )}
                                                </div>

                                                <h3 className="mt-5 line-clamp-2 text-lg font-black">
                                                    {normalized.name}
                                                </h3>

                                                <p className="mt-2 break-all text-xs text-zinc-500">
                                                    CJ ID: {normalized.id || 'N/A'}
                                                </p>

                                                {normalized.sku && (
                                                    <p className="mt-1 break-all text-xs text-zinc-500">
                                                        SKU: {normalized.sku}
                                                    </p>
                                                )}

                                                <p className="mt-4 text-2xl font-black">
                                                    {normalized.price ? `$${normalized.price}` : '$N/A'}
                                                </p>

                                                <button
                                                    type="button"
                                                    onClick={() => prepareImport(product)}
                                                    disabled={!normalized.id}
                                                    className="mt-5 w-full rounded-2xl bg-white px-5 py-3 font-black text-black hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-50"
                                                >
                                                    Prepare import
                                                </button>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    )}

                    {importForm.data.cj_product_id && (
                        <form
                            onSubmit={submitImport}
                            className="mt-12 rounded-3xl border border-zinc-800 bg-zinc-900 p-5 sm:p-8"
                        >
                            <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">
                                Import product
                            </p>

                            <h2 className="mt-3 text-3xl font-black">
                                Edit before import
                            </h2>

                            <p className="mt-3 max-w-2xl text-sm text-zinc-400">
                                This saves a local copy in your store. You can later edit title, description, price, and visibility from Local products.
                            </p>

                            <div className="mt-8 grid gap-5 md:grid-cols-2">
                                <Field
                                    label="CJ Product ID"
                                    value={importForm.data.cj_product_id}
                                    readOnly
                                    error={importForm.errors.cj_product_id}
                                />

                                <Field
                                    label="CJ SKU"
                                    value={importForm.data.cj_sku}
                                    onChange={(value) => importForm.setData('cj_sku', value)}
                                    error={importForm.errors.cj_sku}
                                />

                                <Field
                                    label="Name"
                                    value={importForm.data.name}
                                    onChange={(value) => importForm.setData('name', value)}
                                    error={importForm.errors.name}
                                />

                                <Field
                                    label="Image URL"
                                    value={importForm.data.image_url}
                                    onChange={(value) => importForm.setData('image_url', value)}
                                    error={importForm.errors.image_url}
                                />

                                <Field
                                    label="Selling price"
                                    type="number"
                                    value={importForm.data.price}
                                    onChange={(value) => importForm.setData('price', value)}
                                    error={importForm.errors.price}
                                />

                                <Field
                                    label="Cost price"
                                    type="number"
                                    value={importForm.data.cost_price}
                                    onChange={(value) => importForm.setData('cost_price', value)}
                                    error={importForm.errors.cost_price}
                                />

                                <Field
                                    label="Stock"
                                    type="number"
                                    value={importForm.data.stock}
                                    onChange={(value) => importForm.setData('stock', value)}
                                    error={importForm.errors.stock}
                                />

                                <div className="md:col-span-2">
                                    <label className="text-sm font-bold text-zinc-300">
                                        Description
                                    </label>

                                    <textarea
                                        rows="5"
                                        value={importForm.data.description}
                                        onChange={(e) => importForm.setData('description', e.target.value)}
                                        className="mt-2 w-full rounded-2xl border border-zinc-800 bg-zinc-950 px-4 py-4 text-white outline-none placeholder:text-zinc-600 focus:border-white"
                                    />

                                    {importForm.errors.description && (
                                        <p className="mt-2 text-sm text-red-400">
                                            {importForm.errors.description}
                                        </p>
                                    )}
                                </div>
                            </div>

                            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                                <button
                                    type="submit"
                                    disabled={importForm.processing}
                                    className="rounded-2xl bg-white px-8 py-4 font-black text-black hover:bg-zinc-200 disabled:opacity-60"
                                >
                                    {importForm.processing ? 'Importing...' : 'Import to store'}
                                </button>

                                <Link
                                    href="/admin/products"
                                    className="rounded-2xl border border-zinc-700 px-8 py-4 text-center font-black hover:border-white"
                                >
                                    View local products
                                </Link>
                            </div>
                        </form>
                    )}
                </section>
            </main>
        </>
    );
}

function Field({ label, value, onChange, error, type = 'text', readOnly = false }) {
    return (
        <div>
            <label className="text-sm font-bold text-zinc-300">
                {label}
            </label>

            <input
                type={type}
                value={value ?? ''}
                readOnly={readOnly}
                onChange={(e) => onChange?.(e.target.value)}
                className="mt-2 w-full rounded-2xl border border-zinc-800 bg-zinc-950 px-4 py-4 text-white outline-none placeholder:text-zinc-600 focus:border-white read-only:text-zinc-500"
                step={type === 'number' ? '0.01' : undefined}
                min={type === 'number' ? '0' : undefined}
            />

            {error && (
                <p className="mt-2 text-sm text-red-400">
                    {error}
                </p>
            )}
        </div>
    );
}

function extractProducts(results) {
    if (!results?.data) return [];

    const root = results.data;
    const candidates = [];

    collectProductCandidates(root, candidates);

    const unique = new Map();

    for (const item of candidates) {
        const normalized = normalizeProduct(item);

        if (!normalized.id) continue;
        if (!normalized.name || normalized.name === 'CJ product') continue;

        unique.set(normalized.id, item);
    }

    return Array.from(unique.values());
}

function collectProductCandidates(value, output) {
    if (!value) return;

    if (Array.isArray(value)) {
        for (const item of value) {
            collectProductCandidates(item, output);
        }

        return;
    }

    if (typeof value !== 'object') return;

    if (isRealProductObject(value)) {
        output.push(value);
        return;
    }

    const keysToSearch = [
        'productList',
        'list',
        'content',
        'records',
        'products',
        'productList',
        'items',
        'data',
        'result',
        'rows',
    ];

    for (const key of keysToSearch) {
        if (value[key]) {
            collectProductCandidates(value[key], output);
        }
    }
}

function isRealProductObject(product) {
    const hasProductId = Boolean(
        product.pid ||
        product.productId ||
        product.productIdEn ||
        product.cjProductId ||
        product.id,
    );

    const hasProductName = Boolean(
        product.productNameEn ||
        product.productName ||
        product.nameEn ||
        product.title ||
        product.productTitle ||
        product.enName,
    );

    const hasProductSignal = Boolean(
        product.productImage ||
        product.productImageUrl ||
        product.bigImage ||
        product.sellPrice ||
        product.productSellPrice ||
        product.nowPrice ||
        product.lowestPrice ||
        product.productSku ||
        product.sku,
    );

    const looksLikeCategoryOnly =
        product.currentLevel !== undefined &&
        product.name &&
        !product.productNameEn &&
        !product.productName &&
        !product.nameEn &&
        !product.sellPrice &&
        !product.productImage &&
        !product.bigImage;

    return hasProductId && hasProductName && hasProductSignal && !looksLikeCategoryOnly;
}

function normalizeProduct(product) {
    const id = firstValue([
        product.pid,
        product.productId,
        product.productIdEn,
        product.cjProductId,
        product.id,
    ]);

    const name = firstValue([
        product.productNameEn,
        product.productName,
        product.nameEn,
        product.title,
        product.productTitle,
        product.enName,
    ]) || 'CJ product';

    const image = firstValue([
        product.productImage,
        product.productImageUrl,
        product.bigImage,
        product.image,
        product.imageUrl,
        product.thumbnail,
        product.productImageSet?.[0],
        product.productImages?.[0],
        product.images?.[0],
        product.imageList?.[0],
        product.productImageList?.[0],
        product.productImgList?.[0],
    ]);

    const price = firstValue([
        product.sellPrice,
        product.productSellPrice,
        product.nowPrice,
        product.lowestPrice,
        product.suggestSellPrice,
        product.sellPriceMax,
        product.sellPriceMin,
        product.productPrice,
        product.price,
    ]);

    const costPrice = firstValue([
        product.costPrice,
        product.nowPrice,
        product.lowestPrice,
        product.sellPrice,
        product.productSellPrice,
        product.productPrice,
        product.price,
    ]);

    const sku = firstValue([
        product.productSku,
        product.sku,
        product.variantSku,
        product.cjSku,
        product.spu,
    ]);

    const variantId = firstValue([
        product.variantId,
        product.vid,
        product.cjVariantId,
    ]);

    const stock = Number(firstValue([
        product.totalVerifiedInventory,
        product.warehouseInventoryNum,
        product.stock,
        product.inventory,
        product.productStock,
        product.quantity,
    ]) || 100);

    const description = firstValue([
        product.description,
        product.productDescription,
        product.desc,
        product.productDesc,
        name,
    ]);

    return {
        id: id ? String(id) : '',
        sku: sku ? String(sku) : '',
        variantId: variantId ? String(variantId) : '',
        name: String(name),
        image: image ? String(image) : '',
        price: normalizePrice(price),
        costPrice: normalizePrice(costPrice),
        stock: Number.isFinite(stock) && stock >= 0 ? stock : 100,
        description: description ? String(description) : String(name),
    };
}

function firstValue(values) {
    return values.find((value) => {
        if (value === null || value === undefined) return false;
        if (typeof value === 'string' && value.trim() === '') return false;
        return true;
    });
}

function normalizePrice(value) {
    if (value === null || value === undefined || value === '') return '';

    if (typeof value === 'number') {
        return value.toFixed(2);
    }

    const cleaned = String(value)
        .replace('$', '')
        .replace(',', '')
        .trim();

    const number = Number(cleaned);

    if (!Number.isFinite(number)) {
        return '';
    }

    return number.toFixed(2);
}