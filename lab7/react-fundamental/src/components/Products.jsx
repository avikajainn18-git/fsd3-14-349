
import { useEffect, useState } from "react";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("default");
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "https://dummyjson.com/products?limit=100"
      );

      if (!response.ok) throw new Error("Unable to fetch products");

      const data = await response.json();
      setProducts(data.products || []);
    } catch (err) {
      console.error(err);
      setError("We couldn't load the collection. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const categories = [
    "all",
    ...new Set(products.map((item) => item.category)),
  ];

  const filteredProducts = products
    .filter((item) => {
      const query = search.toLowerCase().trim();

      return (
        item.title.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query)
      );
    })
    .filter(
      (item) =>
        category === "all" || item.category === category
    )
    .sort((a, b) => {
      if (sort === "low") return a.price - b.price;
      if (sort === "high") return b.price - a.price;
      if (sort === "rating") return b.rating - a.rating;
      if (sort === "name") return a.title.localeCompare(b.title);
      return a.id - b.id;
    });

  const addToCart = (product) => {
    setCart((previous) => {
      const existing = previous.find((item) => item.id === product.id);

      if (existing) {
        if (existing.quantity >= product.stock) return previous;

        return previous.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      if (product.stock <= 0) return previous;

      return [...previous, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id, amount) => {
    setCart((previous) =>
      previous
        .map((item) =>
          item.id === id
            ? {
                ...item,
                quantity: Math.min(
                  item.stock,
                  item.quantity + amount
                ),
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-[#f8f7fc] text-slate-800">
      {/* NAVIGATION */}
      <nav className="sticky top-0 z-30 border-b border-violet-100/80 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="#" className="text-2xl font-black tracking-tight">
            shop<span className="text-violet-600">ease.</span>
          </a>

          <button
            onClick={() => setShowCart(!showCart)}
            className="group flex items-center gap-3 rounded-full bg-violet-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-violet-200 transition hover:bg-violet-700 active:scale-95"
          >
            <span>🛍️</span>
            <span>My Bag</span>
            <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-white px-1.5 text-xs text-violet-700">
              {cartCount}
            </span>
          </button>
        </div>
      </nav>

      {/* HERO */}
      <header className="mx-auto max-w-7xl px-5 pb-10 pt-14 sm:px-8 sm:pt-20">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-violet-100 via-purple-50 to-pink-100 px-6 py-12 sm:px-14 sm:py-16">
          <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full bg-white/40 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 right-1/4 h-48 w-48 rounded-full bg-pink-200/40 blur-3xl" />

          <div className="relative max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/70 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-violet-700">
              ✦ Your next favorite
            </span>

            <h1 className="mt-6 text-4xl font-black leading-tight tracking-tight text-slate-900 sm:text-6xl">
              A little joy,
              <br />
              <span className="text-violet-600">
                in every find.
              </span>
            </h1>

            <p className="mt-5 max-w-lg text-base leading-7 text-slate-600 sm:text-lg">
              Thoughtfully picked finds, everyday essentials, and
              lovely things waiting to be yours.
            </p>

            <button
              onClick={() =>
                document
                  .getElementById("collection")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="mt-8 rounded-full bg-slate-900 px-7 py-3.5 font-bold text-white shadow-xl transition hover:-translate-y-1 hover:bg-violet-700 active:scale-95"
            >
              Explore Collection <span className="ml-2">↗</span>
            </button>
          </div>

          <div className="absolute bottom-8 right-10 hidden rotate-6 items-center justify-center rounded-3xl border border-white/80 bg-white/60 p-7 text-6xl shadow-xl backdrop-blur-sm lg:flex">
            🛍️
          </div>
        </div>
      </header>

      {/* CART DRAWER */}
      {showCart && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/30 backdrop-blur-sm"
          onClick={() => setShowCart(false)}
        >
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Shopping cart"
            onClick={(event) => event.stopPropagation()}
            className="ml-auto flex h-full w-full max-w-md flex-col bg-white p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-5">
              <div>
                <h2 className="text-2xl font-black">Your bag</h2>
                <p className="mt-1 text-sm text-slate-500">
                  {cartCount} item{cartCount !== 1 ? "s" : ""}
                </p>
              </div>

              <button
                onClick={() => setShowCart(false)}
                aria-label="Close cart"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-2xl transition hover:bg-violet-100"
              >
                ×
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center text-center">
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-violet-50 text-4xl">
                  🛍️
                </div>
                <h3 className="mt-6 text-xl font-bold">
                  Your bag is waiting
                </h3>
                <p className="mt-2 max-w-xs text-sm leading-6 text-slate-500">
                  Find something you love and it will show up here.
                </p>
                <button
                  onClick={() => setShowCart(false)}
                  className="mt-6 rounded-full bg-violet-600 px-6 py-3 font-bold text-white transition hover:bg-violet-700"
                >
                  Keep exploring
                </button>
              </div>
            ) : (
              <>
                <div className="flex-1 space-y-5 overflow-y-auto py-6">
                  {cart.map((item) => (
                    <div key={item.id} className="flex gap-4">
                      <img
                        src={item.thumbnail}
                        alt={item.title}
                        className="h-24 w-24 rounded-2xl bg-slate-50 object-contain p-2"
                      />

                      <div className="min-w-0 flex-1">
                        <h3 className="line-clamp-2 font-bold">
                          {item.title}
                        </h3>
                        <p className="mt-1 font-bold text-violet-600">
                          ${item.price.toFixed(2)}
                        </p>

                        <div className="mt-3 flex items-center gap-3">
                          <button
                            onClick={() => updateQuantity(item.id, -1)}
                            className="h-8 w-8 rounded-full bg-slate-100 font-bold hover:bg-violet-100"
                          >
                            −
                          </button>
                          <span className="text-sm font-bold">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, 1)}
                            disabled={item.quantity >= item.stock}
                            className="h-8 w-8 rounded-full bg-slate-100 font-bold hover:bg-violet-100 disabled:opacity-40"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      <button
                        onClick={() =>
                          setCart((previous) =>
                            previous.filter((p) => p.id !== item.id)
                          )
                        }
                        aria-label={`Remove ${item.title}`}
                        className="self-start text-xl text-slate-400 hover:text-red-500"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>

                <div className="border-t border-slate-100 pt-5">
                  <div className="flex justify-between text-lg font-black">
                    <span>Subtotal</span>
                    <span>${cartTotal.toFixed(2)}</span>
                  </div>
                  <p className="mt-2 text-xs text-slate-500">
                    Shipping and taxes are not included.
                  </p>

                  <button
                    onClick={() =>
                      alert("Checkout is a demo and is not connected to payments yet.")
                    }
                    className="mt-5 w-full rounded-full bg-violet-600 py-4 font-bold text-white shadow-lg shadow-violet-200 transition hover:bg-violet-700 active:scale-[0.98]"
                  >
                    Continue to checkout →
                  </button>

                  <button
                    onClick={() => setCart([])}
                    className="mt-3 w-full py-2 text-sm font-semibold text-slate-400 transition hover:text-red-500"
                  >
                    Clear bag
                  </button>
                </div>
              </>
            )}
          </aside>
        </div>
      )}

      {/* COLLECTION */}
      <main
        id="collection"
        className="mx-auto max-w-7xl scroll-mt-24 px-5 pb-16 sm:px-8"
      >
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-violet-600">
            The good stuff
          </p>
          <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
                Explore the collection
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Find your next little obsession.
              </p>
            </div>
            {!loading && !error && (
              <span className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-500 shadow-sm ring-1 ring-slate-100">
                {filteredProducts.length} products
              </span>
            )}
          </div>
        </div>

        {/* FILTER BAR */}
        <div className="mb-8 grid gap-3 rounded-2xl border border-white bg-white/80 p-3 shadow-sm sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">
          <div className="flex items-center gap-3 rounded-xl bg-slate-50 px-4 focus-within:ring-2 focus-within:ring-violet-200">
            <span className="text-lg">⌕</span>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search your favorites..."
              aria-label="Search products"
              className="w-full bg-transparent py-3 text-sm outline-none placeholder:text-slate-400"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="text-slate-400 hover:text-slate-800"
              >
                ×
              </button>
            )}
          </div>

          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            aria-label="Filter category"
            className="rounded-xl bg-slate-50 px-4 py-3 text-sm outline-none transition focus:ring-2 focus:ring-violet-200"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat === "all"
                  ? "All categories"
                  : cat.replaceAll("-", " ")}
              </option>
            ))}
          </select>

          <select
            value={sort}
            onChange={(event) => setSort(event.target.value)}
            aria-label="Sort products"
            className="rounded-xl bg-slate-50 px-4 py-3 text-sm outline-none transition focus:ring-2 focus:ring-violet-200"
          >
            <option value="default">Recommended</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
            <option value="rating">Top rated</option>
            <option value="name">Name: A to Z</option>
          </select>
        </div>

        {/* LOADING */}
        {loading ? (
          <div className="flex min-h-72 flex-col items-center justify-center">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-violet-100 border-t-violet-600" />
            <p className="mt-4 text-sm text-slate-500">
              Curating your collection...
            </p>
          </div>
        ) : error ? (
          <div className="rounded-3xl bg-white px-6 py-20 text-center shadow-sm">
            <p className="text-4xl">🌷</p>
            <h3 className="mt-4 text-xl font-bold">
              A little hiccup
            </h3>
            <p className="mt-2 text-slate-500">{error}</p>
            <button
              onClick={loadProducts}
              className="mt-6 rounded-full bg-violet-600 px-6 py-3 font-bold text-white hover:bg-violet-700"
            >
              Try again
            </button>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="rounded-3xl bg-white px-6 py-20 text-center shadow-sm">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-violet-50 text-3xl">
              🔎
            </div>
            <h3 className="mt-5 text-2xl font-black">
              Nothing caught your eye?
            </h3>
            <p className="mt-2 text-slate-500">
              Try another search. Your perfect find might be one click away.
            </p>
            <button
              onClick={() => {
                setSearch("");
                setCategory("all");
                setSort("default");
              }}
              className="mt-6 rounded-full bg-violet-600 px-6 py-3 font-bold text-white transition hover:bg-violet-700"
            >
              Show everything
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((item) => {
              const cartItem = cart.find((p) => p.id === item.id);

              return (
                <article
                  key={item.id}
                  className="group overflow-hidden rounded-3xl border border-white bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-violet-100/80"
                >
                  {/* PRODUCT IMAGE */}
                  <div className="relative m-2 overflow-hidden rounded-[1.35rem] bg-[#f7f5fb]">
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      loading="lazy"
                      className="h-60 w-full object-contain p-5 transition-transform duration-500 group-hover:scale-110"
                    />

                    <span className="absolute left-3 top-3 max-w-[70%] truncate rounded-full border border-white/80 bg-white/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-violet-700 shadow-sm backdrop-blur">
                      {item.category.replaceAll("-", " ")}
                    </span>

                    {item.discountPercentage > 0 && (
                      <span className="absolute right-3 top-3 rounded-full bg-violet-600 px-3 py-1.5 text-[10px] font-bold text-white shadow-sm">
                        -{Math.round(item.discountPercentage)}%
                      </span>
                    )}
                  </div>

                  {/* PRODUCT DETAILS */}
                  <div className="p-5 pt-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-slate-400">
                        {item.brand || "ShopEase selection"}
                      </span>
                      <span className="text-sm font-bold text-amber-500">
                        ★ {item.rating.toFixed(1)}
                      </span>
                    </div>

                    <h3 className="mt-2 line-clamp-1 text-lg font-bold text-slate-800 transition-colors group-hover:text-violet-600">
                      {item.title}
                    </h3>

                    <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-5 text-slate-500">
                      {item.description}
                    </p>

                    <div className="mt-5 flex items-end justify-between gap-2">
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                          Price
                        </p>
                        <p className="mt-1 text-2xl font-black tracking-tight text-slate-900">
                          ${item.price.toFixed(2)}
                        </p>
                      </div>

                      <span
                        className={`mb-1 text-[10px] font-semibold ${
                          item.stock > 0
                            ? "text-emerald-600"
                            : "text-red-500"
                        }`}
                      >
                        {item.stock > 0 ? "● In stock" : "● Sold out"}
                      </span>
                    </div>

                    <button
                      onClick={() => addToCart(item)}
                      disabled={
                        item.stock <= 0 ||
                        (cartItem?.quantity ?? 0) >= item.stock
                      }
                      className={`mt-5 w-full rounded-full py-3.5 text-sm font-bold transition-all duration-200 active:scale-[0.97] disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400 ${
                        cartItem
                          ? "bg-emerald-500 text-white hover:bg-emerald-600"
                          : "bg-slate-900 text-white hover:bg-violet-600"
                      }`}
                    >
                      {item.stock <= 0
                        ? "Sold out"
                        : cartItem &&
                          cartItem.quantity >= item.stock
                        ? "Maximum quantity reached"
                        : cartItem
                        ? `✓ Added (${cartItem.quantity}) · Add more`
                        : "＋ Add to bag"}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>

      {/* FOOTER */}
      <footer className="border-t border-violet-100 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-8 text-center sm:flex-row sm:px-8 sm:text-left">
          <a href="#" className="text-xl font-black tracking-tight">
            shop<span className="text-violet-600">ease.</span>
          </a>
          <p className="text-xs text-slate-400">
            A little joy in every find. ✦ © 2026 ShopEase
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Products;
