'use client';

import { useState } from 'react';
import { ChevronRight, ChevronDown } from 'lucide-react';
import type { DiffNode as DiffNodeType } from '@/types';
import { TypeBadge } from './type-badge';
import { formatValue } from '@/lib/diff';

interface DiffNodeProps {
  node: DiffNodeType;
  depth?: number;
}

const typeColors = {
  added: 'bg-green-50 dark:bg-green-950/50 border-l-4 border-green-500',
  removed: 'bg-red-50 dark:bg-red-950/50 border-l-4 border-red-500',
  changed: 'bg-blue-50 dark:bg-blue-950/50 border-l-4 border-blue-500',
  type_changed: 'bg-amber-50 dark:bg-amber-950/50 border-l-4 border-amber-500',
  unchanged: '',
};

const prefixes = {
  added: '+',
  removed: '-',
  changed: '~',
  type_changed: '!',
  unchanged: ' ',
};

const prefixColors = {
  added: 'text-green-600 dark:text-green-400',
  removed: 'text-red-600 dark:text-red-400',
  changed: 'text-blue-600 dark:text-blue-400',
  type_changed: 'text-amber-600 dark:text-amber-400',
  unchanged: 'text-zinc-400 dark:text-zinc-500',
};

export function DiffNodeComponent({ node, depth = 0 }: DiffNodeProps) {
  const [isExpanded, setIsExpanded] = useState(true);
  const hasChildren = node.children && node.children.length > 0;
  const indent = depth * 20;

  const isRoot = node.key === 'root' && depth === 0;

  // Format the display value
  const displayValue = () => {
    if (node.type === 'added') {
      return (
        <span className="text-green-700 dark:text-green-300">
          {formatValue(node.rightValue)}
        </span>
      );
    }

    if (node.type === 'removed') {
      return (
        <span className="text-red-700 dark:text-red-300 line-through">
          {formatValue(node.leftValue)}
        </span>
      );
    }

    if (node.type === 'changed' || node.type === 'type_changed') {
      // For containers, don't show values
      if (hasChildren) return null;

      return (
        <>
          <span className="text-red-700 dark:text-red-300 line-through mr-2">
            {formatValue(node.leftValue)}
          </span>
          <span className="text-zinc-400 mx-1">→</span>
          <span className="text-green-700 dark:text-green-300 ml-2">
            {formatValue(node.rightValue)}
          </span>
        </>
      );
    }

    // Unchanged
    if (hasChildren) return null;
    return (
      <span className="text-zinc-600 dark:text-zinc-400">
        {formatValue(node.leftValue)}
      </span>
    );
  };

  // Skip rendering root node wrapper, just render children
  if (isRoot && hasChildren) {
    return (
      <div className="font-mono text-sm">
        {node.children!.map((child, index) => (
          <DiffNodeComponent key={`${child.key}-${index}`} node={child} depth={0} />
        ))}
      </div>
    );
  }

  return (
    <div className={`${typeColors[node.type]} rounded-sm`}>
      <div
        className={`flex items-start py-1 px-2 hover:bg-zinc-100/50 dark:hover:bg-zinc-800/50 cursor-pointer`}
        style={{ paddingLeft: `${indent + 8}px` }}
        onClick={() => hasChildren && setIsExpanded(!isExpanded)}
      >
        {/* Expand/collapse icon */}
        <span className="w-4 flex-shrink-0 mr-1">
          {hasChildren ? (
            isExpanded ? (
              <ChevronDown className="w-4 h-4 text-zinc-400" />
            ) : (
              <ChevronRight className="w-4 h-4 text-zinc-400" />
            )
          ) : null}
        </span>

        {/* Diff prefix */}
        <span className={`w-4 flex-shrink-0 font-bold ${prefixColors[node.type]}`}>
          {prefixes[node.type]}
        </span>

        {/* Key */}
        <span className="text-zinc-800 dark:text-zinc-200 font-medium mr-1">
          {node.key}
        </span>

        {/* Colon separator */}
        <span className="text-zinc-400 mr-2">:</span>

        {/* Value */}
        <span className="flex-1 flex items-center flex-wrap">
          {displayValue()}

          {/* Type change badge */}
          {node.type === 'type_changed' && node.leftType && node.rightType && (
            <TypeBadge from={node.leftType} to={node.rightType} />
          )}
        </span>
      </div>

      {/* Children */}
      {hasChildren && isExpanded && (
        <div>
          {node.children!.map((child, index) => (
            <DiffNodeComponent
              key={`${child.key}-${index}`}
              node={child}
              depth={depth + 1}
            />
          ))}
        </div>
      )}
    </div>
  );
}
