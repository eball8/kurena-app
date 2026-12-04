export function SkeletonShelf({ count = 5 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="rounded-xl bg-[#11131C] border border-white/[0.08] overflow-hidden"
        >
          <div className="aspect-[3/4] w-full skeleton-shimmer" />
          <div className="p-3.5 space-y-2">
            <div className="h-3 w-2/3 rounded skeleton-shimmer" />
            <div className="h-4 w-5/6 rounded skeleton-shimmer" />
            <div className="h-3 w-1/2 rounded skeleton-shimmer" />
          </div>
        </div>
      ))}
    </div>
  );
}
