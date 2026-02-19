import type { SchemaProperty } from '@/types';

/**
 * Infer the TypeScript type of a value.
 */
function inferType(value: unknown): string {
  if (value === null) return 'null';
  if (value === undefined) return 'undefined';

  const type = typeof value;

  switch (type) {
    case 'string':
      return 'string';
    case 'number':
      return 'number';
    case 'boolean':
      return 'boolean';
    case 'object':
      if (Array.isArray(value)) {
        if (value.length === 0) return 'unknown[]';
        // Get unique types from array elements
        const elementTypes = new Set(value.map(inferType));
        const unionType = Array.from(elementTypes).join(' | ');
        return elementTypes.size > 1 ? `(${unionType})[]` : `${unionType}[]`;
      }
      return 'object';
    default:
      return 'unknown';
  }
}

/**
 * Infer schema properties from an object value.
 */
export function inferProperties(value: unknown, name = 'value'): SchemaProperty {
  const type = inferType(value);

  const property: SchemaProperty = {
    name,
    type,
    optional: value === null || value === undefined,
  };

  if (value !== null && typeof value === 'object' && !Array.isArray(value)) {
    const obj = value as Record<string, unknown>;
    const children: SchemaProperty[] = [];

    for (const key of Object.keys(obj).sort()) {
      children.push(inferProperties(obj[key], key));
    }

    if (children.length > 0) {
      property.children = children;
    }
  }

  if (Array.isArray(value) && value.length > 0) {
    // For arrays, infer the structure of the first non-null element
    const firstElement = value.find(v => v !== null && v !== undefined);
    if (firstElement !== null && typeof firstElement === 'object') {
      property.children = [inferProperties(firstElement, 'element')];
    }
  }

  return property;
}

/**
 * Merge multiple schema properties into a union type.
 * Used for array elements that may have varying structures.
 */
export function mergeArrayElementTypes(values: unknown[]): string {
  if (values.length === 0) return 'unknown';

  const types = new Set<string>();

  for (const value of values) {
    types.add(inferType(value));
  }

  const typeArray = Array.from(types);
  if (typeArray.length === 1) return typeArray[0];
  return typeArray.join(' | ');
}
