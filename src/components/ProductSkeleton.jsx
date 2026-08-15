export default function ProductSkeleton() {
  return (
    <div className="animate-pulse overflow-hidden rounded-[1.75rem] border border-zinc-200 bg-white">
      <div className="aspect-[4/3] bg-zinc-100" />
      <div className="space-y-3 p-5">
        <div className="h-3 w-20 rounded bg-zinc-100" />
        <div className="h-5 w-4/5 rounded bg-zinc-100" />
        <div className="h-4 w-full rounded bg-zinc-100" />
        <div className="h-4 w-2/3 rounded bg-zinc-100" />
        <div className="mt-5 h-10 rounded-full bg-zinc-100" />
      </div>
    </div>
  )
}
