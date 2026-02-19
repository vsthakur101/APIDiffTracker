'use client';

import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { DataFormat } from '@/types';

interface InputPanelProps {
  title: string;
  value: string;
  onChange: (value: string) => void;
  format: DataFormat;
  error?: string;
  placeholder?: string;
}

const formatLabels: Record<DataFormat, string> = {
  json: 'JSON',
  yaml: 'YAML',
  xml: 'XML',
  unknown: 'Unknown',
};

const formatColors: Record<DataFormat, string> = {
  json: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  yaml: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
  xml: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  unknown: 'bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200',
};

export function InputPanel({
  title,
  value,
  onChange,
  format,
  error,
  placeholder = 'Paste API response here...',
}: InputPanelProps) {
  return (
    <Card className="flex flex-col h-full">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {value.trim() && (
          <Badge variant="secondary" className={formatColors[format]}>
            {formatLabels[format]}
          </Badge>
        )}
      </CardHeader>
      <CardContent className="flex-1 flex flex-col">
        <Textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`flex-1 min-h-[200px] font-mono text-sm resize-none ${
            error ? 'border-red-500 focus:ring-red-500' : ''
          }`}
          spellCheck={false}
        />
        {error && (
          <p className="mt-2 text-sm text-red-500">{error}</p>
        )}
      </CardContent>
    </Card>
  );
}
