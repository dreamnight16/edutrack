interface LoadingSkeletonProps {
  count?: number;
  height?: string;
}

/**
 * The current build reads bundled static JSON synchronously, so nothing renders
 * this yet. Kept as the real loading state for a future asynchronous source.
 */
export function LoadingSkeleton({ count = 3, height }: LoadingSkeletonProps) {
  return (
    <div className="ed-skeleton" aria-hidden="true">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="ed-skeleton__row" style={height ? { height } : undefined} />
      ))}
    </div>
  );
}
