import { useMemo, useState } from 'react'
import CartDrawer from './components/CartDrawer.jsx'
import FilterBar from './components/FilterBar.jsx'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import ProductCard from './components/ProductCard.jsx'
import ProductSkeleton from './components/ProductSkeleton.jsx'
import { useCart } from './hooks/useCart.js'
import { useProducts } from './hooks/useProducts.js'

export default function App() {
  const { products, isLoading, error, retry } = useProducts()
  const cart = useCart()

  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [sort, setSort] = useState('featured')
  const [cartOpen, setCartOpen] = useState(false)

  const categories = useMemo(
    () => [...new Set(products.map((product) => product.category))].sort(),
    [products],
  )

  const visibleProducts = useMemo(() => {
    const query = search.trim().toLowerCase()

    const filtered = products.filter((product) => {
      const matchesSearch =
        !query ||
        product.title.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query)

      const matchesCategory = category === 'all' || product.category === category

      return matchesSearch && matchesCategory
    })

    return [...filtered].sort((a, b) => {
      if (sort === 'price-asc') return a.price - b.price
      if (sort === 'price-desc') return b.price - a.price
      if (sort === 'rating-desc') return b.rating - a.rating
      return a.id - b.id
    })
  }, [products, search, category, sort])

  function handleAddToCart(product) {
    cart.addItem(product)
    setCartOpen(true)
  }

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-950">
      <Header
        cartCount={cart.itemCount}
        onCartOpen={() => setCartOpen(true)}
        search={search}
        onSearchChange={setSearch}
      />

      <main>
        <Hero />

        <section id="products" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <FilterBar
            categories={categories}
            category={category}
            onCategoryChange={setCategory}
            sort={sort}
            onSortChange={setSort}
            resultCount={visibleProducts.length}
          />

          {isLoading && (
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {Array.from({ length: 8 }, (_, index) => <ProductSkeleton key={index} />)}
            </div>
          )}

          {!isLoading && error && (
            <div className="mt-8 rounded-3xl border border-red-200 bg-red-50 p-8 text-center">
              <p className="font-bold text-red-900">We couldn't load the product API.</p>
              <p className="mt-2 text-sm text-red-700">{error}</p>
              <button type="button" onClick={retry} className="mt-5 rounded-full bg-red-900 px-4 py-2.5 text-sm font-bold text-white">
                Retry request
              </button>
            </div>
          )}

          {!isLoading && !error && visibleProducts.length > 0 && (
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {visibleProducts.map((product) => (
                <ProductCard key={product.id} product={product} onAdd={handleAddToCart} />
              ))}
            </div>
          )}

          {!isLoading && !error && visibleProducts.length === 0 && (
            <div className="mt-8 rounded-3xl border border-zinc-200 bg-white p-10 text-center">
              <p className="text-lg font-bold">No products found.</p>
              <p className="mt-2 text-sm text-zinc-500">Try another search term or category.</p>
            </div>
          )}
        </section>
      </main>

      <Footer />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} cart={cart} />
    </div>
  )
}
