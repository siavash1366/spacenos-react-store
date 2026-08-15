import { CloseIcon } from './Icons.jsx'
import { formatCurrency } from '../lib/format.js'

export default function CartDrawer({ open, onClose, cart }) {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Shopping cart">
      <button
        type="button"
        aria-label="Close cart"
        onClick={onClose}
        className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
      />

      <aside className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-5">
          <div>
            <h2 className="text-xl font-black tracking-tight">Your cart</h2>
            <p className="mt-1 text-sm text-zinc-500">{cart.itemCount} item{cart.itemCount === 1 ? '' : 's'}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 hover:bg-zinc-100"
            aria-label="Close cart"
          >
            <CloseIcon />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {cart.items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p className="text-lg font-bold">Your cart is empty.</p>
              <p className="mt-2 max-w-xs text-sm leading-6 text-zinc-500">Add a product to test React state and local persistence.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.items.map((item) => (
                <div key={item.id} className="flex gap-4 rounded-2xl border border-zinc-200 p-3">
                  <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-zinc-100">
                    <img src={item.thumbnail} alt="" className="h-full w-full object-contain p-2" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold">{item.title}</p>
                    <p className="mt-1 text-sm text-zinc-500">{formatCurrency(item.price)}</p>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center rounded-full border border-zinc-200">
                        <button type="button" onClick={() => cart.changeQuantity(item.id, -1)} className="h-8 w-8">−</button>
                        <span className="w-7 text-center text-xs font-bold">{item.quantity}</span>
                        <button type="button" onClick={() => cart.changeQuantity(item.id, 1)} className="h-8 w-8">+</button>
                      </div>
                      <button type="button" onClick={() => cart.removeItem(item.id)} className="text-xs font-semibold text-zinc-500 underline hover:text-zinc-950">
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="border-t border-zinc-200 p-5">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-sm text-zinc-500">Subtotal</span>
            <span className="text-xl font-black">{formatCurrency(cart.subtotal)}</span>
          </div>
          <button
            type="button"
            disabled={cart.items.length === 0}
            className="w-full rounded-full bg-zinc-950 py-3.5 text-sm font-bold text-white transition hover:bg-zinc-700 disabled:cursor-not-allowed disabled:bg-zinc-300"
          >
            Demo checkout
          </button>
          {cart.items.length > 0 && (
            <button type="button" onClick={cart.clearCart} className="mt-3 w-full text-xs font-semibold text-zinc-500 hover:text-zinc-950">
              Clear cart
            </button>
          )}
        </div>
      </aside>
    </div>
  )
}
