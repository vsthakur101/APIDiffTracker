'use client';

import { Badge } from '@/components/ui/badge';
import type { DiffStats } from '@/types';
import { Plus, Minus, RefreshCw, ArrowRightLeft } from 'lucide-react';

interface StatsBarProps {
  stats: DiffStats;
}

export function StatsBar({ stats }: StatsBarProps) {
  return (
    <div className="flex flex-wrap items-center gap-3 p-3 bg-zinc-50 dark:bg-zinc-900 rounded-lg">
      <span className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
        Summary:
      </span>

      <Badge variant="outline" className="bg-green-50 text-green-700 border-green-300 dark:bg-green-950 dark:text-green-200 dark:border-green-700">
        <Plus className="w-3 h-3 mr-1" />
        {stats.added} added
      </Badge>

      <Badge variant="outline" className="bg-red-50 text-red-700 border-red-300 dark:bg-red-950 dark:text-red-200 dark:border-red-700">
        <Minus className="w-3 h-3 mr-1" />
        {stats.removed} removed
      </Badge>

      <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-300 dark:bg-blue-950 dark:text-blue-200 dark:border-blue-700">
        <RefreshCw className="w-3 h-3 mr-1" />
        {stats.changed} changed
      </Badge>

      <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-300 dark:bg-amber-950 dark:text-amber-200 dark:border-amber-700">
        <ArrowRightLeft className="w-3 h-3 mr-1" />
        {stats.typeChanged} type changed
      </Badge>
    </div>
  );
}
