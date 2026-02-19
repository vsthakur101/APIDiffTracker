import { parseStringPromise } from 'xml2js';
import type { ParseOutput } from '@/types';

export async function parseXml(input: string): Promise<ParseOutput> {
  try {
    const data = await parseStringPromise(input.trim(), {
      explicitArray: false,
      mergeAttrs: true,
      trim: true,
    });
    return {
      success: true,
      format: 'xml',
      data,
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Invalid XML';
    return {
      success: false,
      format: 'xml',
      error: message,
    };
  }
}
