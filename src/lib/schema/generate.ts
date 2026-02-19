import type { SchemaProperty, InferredSchema } from '@/types';
import { inferProperties } from './infer';

/**
 * Check if a property name is a valid TypeScript identifier.
 */
function isValidIdentifier(name: string): boolean {
  return /^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(name);
}

/**
 * Format a property name for TypeScript output.
 */
function formatPropertyName(name: string): string {
  if (isValidIdentifier(name)) {
    return name;
  }
  return `"${name.replace(/"/g, '\\"')}"`;
}

/**
 * Generate TypeScript type string from a schema property.
 */
function generateTypeString(property: SchemaProperty, indent = 0): string {
  const spaces = '  '.repeat(indent);

  if (!property.children || property.children.length === 0) {
    return property.type;
  }

  // Object type
  if (property.type === 'object') {
    const props = property.children.map(child => {
      const optional = child.optional ? '?' : '';
      const name = formatPropertyName(child.name);
      const childType = generateTypeString(child, indent + 1);
      return `${spaces}  ${name}${optional}: ${childType};`;
    });

    return `{\n${props.join('\n')}\n${spaces}}`;
  }

  // Array type with object elements
  if (property.type.endsWith('[]') && property.children.length > 0) {
    const elementType = generateTypeString(property.children[0], indent);
    return `${elementType}[]`;
  }

  return property.type;
}

/**
 * Generate a full TypeScript interface from a value.
 */
export function generateInterface(value: unknown, name = 'Response'): string {
  if (value === null || value === undefined) {
    return `type ${name} = ${value === null ? 'null' : 'undefined'};`;
  }

  if (typeof value !== 'object') {
    return `type ${name} = ${typeof value};`;
  }

  if (Array.isArray(value)) {
    if (value.length === 0) {
      return `type ${name} = unknown[];`;
    }

    const firstElement = value.find(v => v !== null && v !== undefined);
    if (firstElement !== null && typeof firstElement === 'object' && !Array.isArray(firstElement)) {
      const elementInterface = generateInterface(firstElement, `${name}Item`);
      return `${elementInterface}\n\ntype ${name} = ${name}Item[];`;
    }

    const property = inferProperties(value, 'root');
    return `type ${name} = ${property.type};`;
  }

  // Object
  const properties = inferProperties(value, 'root');
  const typeBody = generateTypeString(properties);

  return `interface ${name} ${typeBody}`;
}

/**
 * Generate schema from a value.
 */
export function generateSchema(value: unknown, name = 'Response'): InferredSchema {
  const properties = inferProperties(value, 'root');
  const typescript = generateInterface(value, name);

  return {
    typescript,
    properties: properties.children || [properties],
  };
}
