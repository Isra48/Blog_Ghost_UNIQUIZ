import { clsx } from 'clsx';

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={clsx(
        'animate-pulse rounded-lg bg-white/5',
        className
      )}
    />
  );
}

export function ArticleCardSkeleton({ size = 'sm' }: { size?: 'sm' | 'lg' }) {
  return (
    <div className="rounded-2xl bg-surface border border-border overflow-hidden">
      <Skeleton className={clsx('w-full', size === 'lg' ? 'h-56' : 'h-40')} />
      <div className="p-5 space-y-3">
        <div className="flex gap-2">
          <Skeleton className="h-5 w-16 rounded-full" />
          <Skeleton className="h-5 w-20 rounded-full" />
        </div>
        <Skeleton className="h-5 w-full" />
        <Skeleton className="h-5 w-3/4" />
        <div className="flex items-center gap-2 pt-1">
          <Skeleton className="h-6 w-6 rounded-full" />
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-4 w-16 ml-auto" />
        </div>
      </div>
    </div>
  );
}

export function FeaturedCarouselSkeleton() {
  return (
    <div className="rounded-2xl bg-surface border border-border overflow-hidden">
      <Skeleton className="w-full h-72" />
      <div className="p-6 space-y-3">
        <div className="flex gap-2">
          <Skeleton className="h-6 w-20 rounded-full" />
          <Skeleton className="h-6 w-24 rounded-full" />
        </div>
        <Skeleton className="h-7 w-full" />
        <Skeleton className="h-7 w-2/3" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-4/5" />
      </div>
    </div>
  );
}
