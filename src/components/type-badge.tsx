'use client';

import { Badge } from '@/components/ui/badge';
import type { ValueType } from '@/types';

interface TypeBadgeProps {
  from: ValueType;
  to: ValueType;
}

export function TypeBadge({ from, to }: TypeBadgeProps) {
  return (
    <Badge
      variant="outline"
      className="ml-2 text-xs bg-amber-50 text-amber-700 border-amber-300 dark:bg-amber-950 dark:text-amber-200 dark:border-amber-700"
    >
      {from} → {to}
    </Badge>
  );
}
