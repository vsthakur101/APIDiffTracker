'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { DiffResult } from '@/types';
import { DiffNodeComponent } from './diff-node';
import { StatsBar } from './stats-bar';

interface DiffViewerProps {
  result: DiffResult;
}

export function DiffViewer({ result }: DiffViewerProps) {
  return (
    <div className="space-y-4">
      <StatsBar stats={result.stats} />

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium">Structural Diff</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <DiffNodeComponent node={result.root} />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
