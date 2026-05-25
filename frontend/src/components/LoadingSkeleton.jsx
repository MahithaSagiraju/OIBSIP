const CardSkeleton = () => (
  <div className="glass-card p-6 animate-pulse">
    <div className="w-full h-48 bg-white/5 rounded-xl mb-4" />
    <div className="h-5 bg-white/5 rounded w-3/4 mb-2" />
    <div className="h-4 bg-white/5 rounded w-1/2 mb-4" />
    <div className="h-10 bg-white/5 rounded" />
  </div>
);

export const PizzaGridSkeleton = ({ count = 6 }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    {Array.from({ length: count }).map((_, i) => <CardSkeleton key={i} />)}
  </div>
);

export const TableSkeleton = ({ rows = 5 }) => (
  <div className="space-y-3">
    {Array.from({ length: rows }).map((_, i) => (
      <div key={i} className="h-12 bg-white/5 rounded-xl animate-pulse" />
    ))}
  </div>
);
