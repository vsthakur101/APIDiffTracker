import YAML from 'yaml';
import type { ParseOutput } from '@/types';

export function parseYaml(input: string): ParseOutput {
  try {
    const data = YAML.parse(input.trim());
    return {
      success: true,
      format: 'yaml',
      data,
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Invalid YAML';
    return {
      success: false,
      format: 'yaml',
      error: message,
    };
  }
}
