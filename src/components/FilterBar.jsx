import { titleCase } from '../lib/format.js'

export default function FilterBar({ categories, category, onCategoryChange, sort, onSortChange, resultCount }) {
  return (
    <div className="flex flex-col gap-4 border-b border-zinc-200 pb-6 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">Catalog</p>
        <h2 className="mt-2 text-3xl font-black tracking-[-0.04em]">Featured products</h2>
        <p className="mt-2 text-sm text-zinc-500">{resultCount} matching items</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="text-xs font-semibold text-zinc-500">
          Category
          <select
            value={category}
            onChange={(event) => onCategoryChange(event.target.value)}
            className="mt-1.5 block min-w-44 rounded-xl border border-zinc-200 bg-white px-3 py-2.5 text-sm text-zinc-950 outline-none focus:border-zinc-400"
          >
            <option value="all">All categories</option>
            {categories.map((item) => (
              <option key={item} value={item}>{titleCase(item)}</option>
            ))}
          </select>
        </label>

        <label className="text-xs font-semibold text-zinc-500">
          Sort by
          <select
            value={sort}
            onChange={(event) => onSortChange(event.target.value)}
            className="mt-1.5 block min-w-44 rounded-xl border border-zinc-200 bg-white px-3 py-2.5 text-sm text-zinc-950 outline-none focus:border-zinc-400"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
            <option value="rating-desc">Top rated</option>
          </select>
        </label>
      </div>
    </div>
  )
}
