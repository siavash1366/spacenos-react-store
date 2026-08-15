import { formatCurrency, titleCase } from '../lib/format.js'

export default function ProductCard({ product, onAdd }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-zinc-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-zinc-200/60">
      <div className="relative aspect-[4/3] overflow-hidden bg-zinc-100">
        <img
          src={product.thumbnail}
          alt={product.title}
          loading="lazy"
          className="h-full w-full object-contain p-6 transition duration-500 group-hover:scale-105"
        />
        {product.discountPercentage > 10 && (
          <span className="absolute left-4 top-4 rounded-full bg-zinc-950 px-3 py-1 text-[11px] font-bold text-white">
            -{Math.round(product.discountPercentage)}%
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-400">
          {titleCase(product.category)}
        </p>
        <h2 className="mt-2 line-clamp-2 text-lg font-bold tracking-tight text-zinc-950">
          {product.title}
        </h2>
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-zinc-500">{product.description}</p>

        <div className="mt-auto flex items-end justify-between gap-4 pt-5">
          <div>
            <p className="text-lg font-black text-zinc-950">{formatCurrency(product.price)}</p>
            <p className="mt-1 text-xs text-zinc-400">★ {product.rating} · {product.stock} in stock</p>
          </div>
          <button
            type="button"
            onClick={() => onAdd(product)}
            className="shrink-0 rounded-full bg-zinc-950 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-zinc-700 focus:outline-none focus:ring-2 focus:ring-zinc-400 focus:ring-offset-2"
          >
            Add to cart
          </button>
        </div>
      </div>
    </article>
  )
}
