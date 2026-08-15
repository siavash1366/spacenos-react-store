import { CartIcon, SearchIcon } from './Icons.jsx'

export default function Header({ cartCount, onCartOpen, search, onSearchChange }) {
  return (
    <header className="sticky top-0 z-30 border-b border-zinc-200/80 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <a href="#top" className="shrink-0 text-xl font-black tracking-[-0.06em] text-zinc-950">
          NEXA<span className="text-zinc-400">/STORE</span>
        </a>

        <div className="relative ml-auto hidden w-full max-w-md md:block">
          <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <input
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search products..."
            aria-label="Search products"
            className="w-full rounded-full border border-zinc-200 bg-zinc-50 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-zinc-400 focus:bg-white"
          />
        </div>

        <button
          type="button"
          onClick={onCartOpen}
          className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white transition hover:bg-zinc-100"
          aria-label={`Open cart with ${cartCount} items`}
        >
          <CartIcon />
          {cartCount > 0 && (
            <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-zinc-950 px-1 text-[10px] font-bold text-white">
              {cartCount}
            </span>
          )}
        </button>
      </div>

      <div className="border-t border-zinc-100 px-4 pb-3 pt-3 md:hidden">
        <div className="relative mx-auto max-w-7xl">
          <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <input
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search products..."
            aria-label="Search products"
            className="w-full rounded-full border border-zinc-200 bg-zinc-50 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-zinc-400 focus:bg-white"
          />
        </div>
      </div>
    </header>
  )
}
