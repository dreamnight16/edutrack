interface LoadingSkeletonProps {
  count?: number;
  height?: string;
}

/**
 * Kept for future asynchronous data sources; the current build reads bundled
 * static JSON synchronously, so nothing renders this yet.
 */
export function LoadingSkeleton({ count = 3, height = 'h-32' }: LoadingSkeletonProps) {
  return (
    <div className="ed-skeleton" aria-hidden="true">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className={`ed-skeleton__row ${height}`} />
      ))}
    </div>
  );
}
