import { ArrowIcon } from './Icons.jsx'

export default function Hero() {
  return (
    <section id="top" className="overflow-hidden border-b border-zinc-200 bg-zinc-950 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-[1.15fr_0.85fr] md:items-end md:py-24 lg:px-8">
        <div>
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-zinc-400">React portfolio project</p>
          <h1 className="max-w-3xl text-5xl font-black tracking-[-0.06em] sm:text-6xl lg:text-7xl">
            Modern commerce, built for the frontend.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-zinc-300 sm:text-lg">
            Responsive product discovery, REST API data, cart state, filtering, sorting and clean component architecture.
          </p>
          <a
            href="#products"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-zinc-950 transition hover:bg-zinc-200"
          >
            Explore products <ArrowIcon className="h-4 w-4" />
          </a>
        </div>

        <div className="grid grid-cols-2 gap-3 text-sm">
          {[
            ['REST API', 'Live product data'],
            ['React', 'Reusable components'],
            ['Responsive', 'Mobile-first UI'],
            ['State', 'Persistent cart'],
          ].map(([title, subtitle]) => (
            <div key={title} className="rounded-3xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur">
              <p className="font-bold">{title}</p>
              <p className="mt-1 text-zinc-400">{subtitle}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
