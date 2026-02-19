import type { DiffNode, DiffType, DiffStats, TypeChange } from '@/types';
import { getValueType, isPrimitive, isDeepEqual } from './types';

interface DiffContext {
  typeChanges: TypeChange[];
  stats: DiffStats;
}

/**
 * Create a diff node for a given key/value pair.
 */
function createDiffNode(
  key: string,
  path: string[],
  type: DiffType,
  leftValue?: unknown,
  rightValue?: unknown,
  children?: DiffNode[]
): DiffNode {
  const node: DiffNode = {
    key,
    path,
    type,
    leftValue,
    rightValue,
  };

  if (type === 'type_changed' || leftValue !== undefined) {
    node.leftType = getValueType(leftValue);
  }
  if (type === 'type_changed' || rightValue !== undefined) {
    node.rightType = getValueType(rightValue);
  }
  if (children && children.length > 0) {
    node.children = children;
  }

  return node;
}

/**
 * Diff two arrays and return child nodes.
 */
function diffArrays(
  left: unknown[],
  right: unknown[],
  path: string[],
  ctx: DiffContext
): DiffNode[] {
  const children: DiffNode[] = [];
  const maxLen = Math.max(left.length, right.length);

  for (let i = 0; i < maxLen; i++) {
    const itemPath = [...path, String(i)];
    const hasLeft = i < left.length;
    const hasRight = i < right.length;

    if (hasLeft && hasRight) {
      const child = diffValues(String(i), left[i], right[i], itemPath, ctx);
      children.push(child);
    } else if (hasLeft) {
      children.push(createDiffNode(String(i), itemPath, 'removed', left[i], undefined));
      ctx.stats.removed++;
    } else {
      children.push(createDiffNode(String(i), itemPath, 'added', undefined, right[i]));
      ctx.stats.added++;
    }
  }

  return children;
}

/**
 * Diff two objects and return child nodes.
 */
function diffObjects(
  left: Record<string, unknown>,
  right: Record<string, unknown>,
  path: string[],
  ctx: DiffContext
): DiffNode[] {
  const children: DiffNode[] = [];
  const allKeys = new Set([...Object.keys(left), ...Object.keys(right)]);

  // Sort keys for consistent output
  const sortedKeys = Array.from(allKeys).sort();

  for (const key of sortedKeys) {
    const itemPath = [...path, key];
    const hasLeft = Object.prototype.hasOwnProperty.call(left, key);
    const hasRight = Object.prototype.hasOwnProperty.call(right, key);

    if (hasLeft && hasRight) {
      const child = diffValues(key, left[key], right[key], itemPath, ctx);
      children.push(child);
    } else if (hasLeft) {
      children.push(createDiffNode(key, itemPath, 'removed', left[key], undefined));
      ctx.stats.removed++;
    } else {
      children.push(createDiffNode(key, itemPath, 'added', undefined, right[key]));
      ctx.stats.added++;
    }
  }

  return children;
}

/**
 * Recursively diff two values.
 */
function diffValues(
  key: string,
  left: unknown,
  right: unknown,
  path: string[],
  ctx: DiffContext
): DiffNode {
  const leftType = getValueType(left);
  const rightType = getValueType(right);

  // Type changed
  if (leftType !== rightType) {
    ctx.stats.typeChanged++;
    ctx.typeChanges.push({ path, from: leftType, to: rightType });
    return createDiffNode(key, path, 'type_changed', left, right);
  }

  // Both primitives
  if (isPrimitive(left)) {
    if (left === right) {
      ctx.stats.unchanged++;
      return createDiffNode(key, path, 'unchanged', left, right);
    }
    ctx.stats.changed++;
    return createDiffNode(key, path, 'changed', left, right);
  }

  // Both arrays
  if (Array.isArray(left) && Array.isArray(right)) {
    const children = diffArrays(left, right, path, ctx);
    const hasChanges = children.some(c => c.type !== 'unchanged');
    return createDiffNode(
      key,
      path,
      hasChanges ? 'changed' : 'unchanged',
      left,
      right,
      children
    );
  }

  // Both objects
  if (leftType === 'object' && rightType === 'object') {
    const children = diffObjects(
      left as Record<string, unknown>,
      right as Record<string, unknown>,
      path,
      ctx
    );
    const hasChanges = children.some(c => c.type !== 'unchanged');
    return createDiffNode(
      key,
      path,
      hasChanges ? 'changed' : 'unchanged',
      left,
      right,
      children
    );
  }

  // Fallback: deep equality check
  if (isDeepEqual(left, right)) {
    ctx.stats.unchanged++;
    return createDiffNode(key, path, 'unchanged', left, right);
  }

  ctx.stats.changed++;
  return createDiffNode(key, path, 'changed', left, right);
}

/**
 * Compute the structural diff between two values.
 */
export function computeDiff(left: unknown, right: unknown): {
  root: DiffNode;
  typeChanges: TypeChange[];
  stats: DiffStats;
} {
  const ctx: DiffContext = {
    typeChanges: [],
    stats: {
      added: 0,
      removed: 0,
      changed: 0,
      typeChanged: 0,
      unchanged: 0,
    },
  };

  const root = diffValues('root', left, right, [], ctx);

  return {
    root,
    typeChanges: ctx.typeChanges,
    stats: ctx.stats,
  };
}
