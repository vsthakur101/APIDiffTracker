import type { ParseOutput } from '@/types';

export function parseJson(input: string): ParseOutput {
  try {
    const data = JSON.parse(input.trim());
    return {
      success: true,
      format: 'json',
      data,
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Invalid JSON';
    return {
      success: false,
      format: 'json',
      error: message,
    };
  }
}
