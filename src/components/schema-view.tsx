'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Copy, Check } from 'lucide-react';
import type { InferredSchema } from '@/types';

interface SchemaViewProps {
  leftSchema: InferredSchema;
  rightSchema: InferredSchema;
}

function CodeBlock({ code, title }: { code: string; title: string }) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
          {title}
        </span>
        <Button
          variant="ghost"
          size="sm"
          onClick={copyToClipboard}
          className="h-8 px-2"
        >
          {copied ? (
            <Check className="w-4 h-4 text-green-500" />
          ) : (
            <Copy className="w-4 h-4" />
          )}
        </Button>
      </div>
      <pre className="p-4 bg-zinc-950 text-zinc-100 rounded-lg overflow-x-auto text-sm font-mono">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export function SchemaView({ leftSchema, rightSchema }: SchemaViewProps) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium">Inferred TypeScript Schemas</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="left">
          <TabsList className="mb-4">
            <TabsTrigger value="left">Response A</TabsTrigger>
            <TabsTrigger value="right">Response B</TabsTrigger>
            <TabsTrigger value="side-by-side">Side by Side</TabsTrigger>
          </TabsList>

          <TabsContent value="left">
            <CodeBlock code={leftSchema.typescript} title="ResponseA" />
          </TabsContent>

          <TabsContent value="right">
            <CodeBlock code={rightSchema.typescript} title="ResponseB" />
          </TabsContent>

          <TabsContent value="side-by-side">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <CodeBlock code={leftSchema.typescript} title="ResponseA" />
              <CodeBlock code={rightSchema.typescript} title="ResponseB" />
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
