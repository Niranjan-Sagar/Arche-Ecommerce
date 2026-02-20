// src/components/shop/ProductCardSkeleton.jsx
export default function ProductCardSkeleton() {
  return (
    <div className="bg-ink-soft border border-border/30 overflow-hidden">
      {/* Image */}
      <div className="aspect-[3/4] skeleton" />
      {/* Info */}
      <div className="p-5 space-y-3">
        <div className="h-2.5 w-16 skeleton rounded" />
        <div className="h-4 w-3/4 skeleton rounded" />
        <div className="h-3 w-1/2 skeleton rounded" />
        <div className="h-5 w-1/3 skeleton rounded" />
      </div>
    </div>
  );
}
