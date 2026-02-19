'use client';

import { useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { InputPanel } from '@/components/input-panel';
import { DiffViewer } from '@/components/diff-viewer';
import { SchemaView } from '@/components/schema-view';
import { useDiff } from '@/hooks/use-diff';
import { ArrowRightLeft, RotateCcw, Sparkles, Moon, Sun, Github } from 'lucide-react';

export default function Home() {
  const {
    leftInput,
    rightInput,
    leftFormat,
    rightFormat,
    diffResult,
    leftSchema,
    rightSchema,
    isComparing,
    error,
    setLeftInput,
    setRightInput,
    compare,
    reset,
    loadSample,
  } = useDiff();

  // Dark mode toggle
  const toggleDarkMode = useCallback(() => {
    document.documentElement.classList.toggle('dark');
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
        e.preventDefault();
        compare();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [compare]);

  const canCompare = leftInput.trim() && rightInput.trim();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ArrowRightLeft className="w-6 h-6 text-primary" />
            <h1 className="text-xl font-bold">API Diff Tracker</h1>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={toggleDarkMode}>
              <Sun className="w-5 h-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute w-5 h-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              <span className="sr-only">Toggle theme</span>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github className="w-5 h-5" />
                <span className="sr-only">GitHub</span>
              </a>
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6 space-y-6">
        {/* Input Panels */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <InputPanel
            title="Response A"
            value={leftInput}
            onChange={setLeftInput}
            format={leftFormat}
            placeholder="Paste your first API response (JSON, YAML, or XML)..."
          />
          <InputPanel
            title="Response B"
            value={rightInput}
            onChange={setRightInput}
            format={rightFormat}
            placeholder="Paste your second API response (JSON, YAML, or XML)..."
          />
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button
            onClick={compare}
            disabled={!canCompare || isComparing}
            className="min-w-[160px]"
          >
            {isComparing ? (
              <>
                <span className="animate-spin mr-2">
                  <ArrowRightLeft className="w-4 h-4" />
                </span>
                Comparing...
              </>
            ) : (
              <>
                <ArrowRightLeft className="w-4 h-4 mr-2" />
                Compare Responses
              </>
            )}
          </Button>

          <Button variant="outline" onClick={loadSample}>
            <Sparkles className="w-4 h-4 mr-2" />
            Load Sample
          </Button>

          <Button variant="ghost" onClick={reset}>
            <RotateCcw className="w-4 h-4 mr-2" />
            Reset
          </Button>

          <span className="text-sm text-muted-foreground hidden sm:inline">
            Press <kbd className="px-1.5 py-0.5 text-xs bg-muted rounded">Ctrl</kbd>+
            <kbd className="px-1.5 py-0.5 text-xs bg-muted rounded">Enter</kbd> to compare
          </span>
        </div>

        {/* Error Display */}
        {error && (
          <div className="p-4 bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 rounded-lg">
            <p className="text-red-700 dark:text-red-300 text-sm">{error}</p>
          </div>
        )}

        {/* Results */}
        {diffResult && (
          <div className="space-y-6">
            <DiffViewer result={diffResult} />

            {leftSchema && rightSchema && (
              <SchemaView leftSchema={leftSchema} rightSchema={rightSchema} />
            )}
          </div>
        )}

        {/* Empty State */}
        {!diffResult && !error && (
          <div className="text-center py-12 text-muted-foreground">
            <ArrowRightLeft className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <h2 className="text-lg font-medium mb-2">
              Paste two API responses to compare
            </h2>
            <p className="text-sm">
              Supports JSON, YAML, and XML. Auto-detects format.
            </p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-auto">
        <div className="container mx-auto px-4 py-4 text-center text-sm text-muted-foreground">
          API Diff Tracker - Compare API responses with visual diff and type change detection
        </div>
      </footer>
    </div>
  );
}
