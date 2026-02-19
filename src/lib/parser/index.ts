import type { DataFormat, ParseOutput } from '@/types';
import { detectFormat } from './detect';
import { parseJson } from './json';
import { parseYaml } from './yaml';
import { parseXml } from './xml';

export { detectFormat } from './detect';
export { parseJson } from './json';
export { parseYaml } from './yaml';
export { parseXml } from './xml';

/**
 * Parse input text with auto-format detection.
 * Returns parsed data and detected format.
 */
export async function parse(input: string, format?: DataFormat): Promise<ParseOutput> {
  const trimmed = input.trim();

  if (!trimmed) {
    return {
      success: false,
      format: 'unknown',
      error: 'Empty input',
    };
  }

  const detectedFormat = format ?? detectFormat(trimmed);

  switch (detectedFormat) {
    case 'json':
      return parseJson(trimmed);

    case 'yaml':
      return parseYaml(trimmed);

    case 'xml':
      return parseXml(trimmed);

    case 'unknown':
    default:
      // Try each parser in order
      const jsonResult = parseJson(trimmed);
      if (jsonResult.success) return jsonResult;

      const yamlResult = parseYaml(trimmed);
      if (yamlResult.success) return yamlResult;

      const xmlResult = await parseXml(trimmed);
      if (xmlResult.success) return xmlResult;

      return {
        success: false,
        format: 'unknown',
        error: 'Could not parse input. Supported formats: JSON, YAML, XML',
      };
  }
}
