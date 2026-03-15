import React from 'react';
import { Star } from 'lucide-react';
import { getStarArray } from '../../utils';

interface Props {
  rating: number;
  size?: number;
  showValue?: boolean;
  count?: number;
}

export default function StarRating({ rating, size = 14, showValue = false, count }: Props) {
  const stars = getStarArray(rating);
  return (
    <div className="flex items-center gap-1">
      <div className="flex items-center gap-0.5">
        {stars.map((type, i) => (
          <Star
            key={i}
            size={size}
            className={
              type === 'full' ? 'text-amber-400 fill-amber-400' :
              type === 'half' ? 'text-amber-400 fill-amber-200' :
              'text-neutral-200 fill-neutral-200'
            }
          />
        ))}
      </div>
      {showValue && <span className="text-xs font-sans text-neutral-500 ml-1">{rating.toFixed(1)}</span>}
      {count !== undefined && <span className="text-xs font-sans text-neutral-400">({count})</span>}
    </div>
  );
}
