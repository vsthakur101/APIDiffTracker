import type { DataFormat } from '@/types';

/**
 * Auto-detect the format of input text.
 * Detection order: JSON -> XML -> YAML
 *
 * JSON: starts with { or [ and is valid JSON
 * XML: starts with < (likely XML/HTML)
 * YAML: fallback for key: value style content
 */
export function detectFormat(input: string): DataFormat {
  const trimmed = input.trim();

  if (!trimmed) {
    return 'unknown';
  }

  // Check for JSON (starts with { or [)
  if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
    try {
      JSON.parse(trimmed);
      return 'json';
    } catch {
      // Not valid JSON, could be malformed or YAML object
    }
  }

  // Check for XML (starts with <)
  if (trimmed.startsWith('<')) {
    // Basic XML detection - starts with < and contains matching tags
    const hasClosingTag = /<\/\w+>/.test(trimmed) || /\/>/.test(trimmed);
    const hasDeclaration = trimmed.startsWith('<?xml');
    if (hasClosingTag || hasDeclaration) {
      return 'xml';
    }
  }

  // Check for YAML patterns
  // YAML typically has key: value pairs, lists with -, or multi-line strings
  const yamlPatterns = [
    /^[\w-]+:\s*.+$/m,  // key: value
    /^-\s+.+$/m,         // list item
    /^\s{2,}[\w-]+:/m,   // indented key
  ];

  if (yamlPatterns.some(pattern => pattern.test(trimmed))) {
    return 'yaml';
  }

  // Last attempt: try JSON parse for edge cases like bare primitives
  try {
    JSON.parse(trimmed);
    return 'json';
  } catch {
    // Not JSON
  }

  return 'unknown';
}
