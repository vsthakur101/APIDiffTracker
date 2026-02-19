/**
 * Convert a path array to a string representation.
 * e.g., ['user', 'address', 'city'] -> 'user.address.city'
 */
export function pathToString(path: string[]): string {
  if (path.length === 0) return 'root';

  return path
    .map((segment, index) => {
      // If segment is a number (array index), use bracket notation
      if (/^\d+$/.test(segment)) {
        return `[${segment}]`;
      }
      // If first segment or after bracket notation, no dot needed
      if (index === 0) {
        return segment;
      }
      // Check if previous segment was array index
      const prev = path[index - 1];
      if (/^\d+$/.test(prev)) {
        return `.${segment}`;
      }
      return `.${segment}`;
    })
    .join('');
}

/**
 * Get the depth of a path for indentation purposes.
 */
export function getDepth(path: string[]): number {
  return path.length;
}

/**
 * Escape a string for JSON display.
 */
export function escapeJsonString(str: string): string {
  return str
    .replace(/\\/g, '\\\\')
    .replace(/"/g, '\\"')
    .replace(/\n/g, '\\n')
    .replace(/\r/g, '\\r')
    .replace(/\t/g, '\\t');
}
