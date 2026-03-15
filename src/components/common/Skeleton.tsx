import React from 'react';
import { clsx } from 'clsx';

interface SkeletonProps {
  className?: string;
  rounded?: 'sm' | 'md' | 'lg' | 'full' | 'xl' | '2xl';
}

export function Skeleton({ className, rounded = 'md' }: SkeletonProps) {
  const radii = {
    sm: 'rounded-sm',
    md: 'rounded-md',
    lg: 'rounded-lg',
    xl: 'rounded-xl',
    '2xl': 'rounded-2xl',
    full: 'rounded-full',
  };
  return (
    <div
      className={clsx(
        'bg-neutral-200 animate-pulse',
        radii[rounded],
        className
      )}
    />
  );
}

export function ProductCardSkeleton() {
  return (
    <div className="group">
      <Skeleton className="w-full aspect-[3/4]" rounded="xl" />
      <div className="mt-3 space-y-2">
        <Skeleton className="h-3 w-1/3" rounded="full" />
        <Skeleton className="h-4 w-2/3" rounded="full" />
        <Skeleton className="h-3 w-1/4" rounded="full" />
        <Skeleton className="h-4 w-1/2 mt-1" rounded="full" />
      </div>
    </div>
  );
}

export function ProductDetailSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-[72px] max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex gap-3">
        <div className="flex flex-col gap-2 w-16">
          {[1, 2, 3].map(i => <Skeleton key={i} className="w-16 h-16" rounded="xl" />)}
        </div>
        <Skeleton className="flex-1 aspect-[3/4]" rounded="2xl" />
      </div>
      <div className="space-y-4">
        <Skeleton className="h-6 w-1/3" rounded="full" />
        <Skeleton className="h-9 w-3/4" rounded="lg" />
        <Skeleton className="h-4 w-1/2" rounded="full" />
        <Skeleton className="h-10 w-1/3" rounded="lg" />
        <div className="flex gap-2 pt-2">
          {[1, 2, 3].map(i => <Skeleton key={i} className="w-9 h-9" rounded="full" />)}
        </div>
        <div className="flex gap-2">
          {[1, 2, 3, 4].map(i => <Skeleton key={i} className="w-10 h-10" rounded="xl" />)}
        </div>
        <div className="flex gap-3 pt-4">
          <Skeleton className="flex-1 h-12" rounded="xl" />
          <Skeleton className="flex-1 h-12" rounded="xl" />
        </div>
      </div>
    </div>
  );
}

export function OrderCardSkeleton() {
  return (
    <div className="p-5 border-b border-neutral-100 space-y-3">
      <div className="flex justify-between">
        <Skeleton className="h-4 w-24" rounded="full" />
        <Skeleton className="h-4 w-16" rounded="full" />
      </div>
      <div className="flex gap-2">
        {[1, 2, 3].map(i => <Skeleton key={i} className="w-14 h-14" rounded="xl" />)}
      </div>
    </div>
  );
}

export default Skeleton;
