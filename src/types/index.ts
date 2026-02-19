export type DiffType = 'added' | 'removed' | 'changed' | 'unchanged' | 'type_changed';
export type DataFormat = 'json' | 'yaml' | 'xml' | 'unknown';
export type ValueType = 'string' | 'number' | 'boolean' | 'null' | 'array' | 'object' | 'undefined';

export interface DiffNode {
  key: string;
  path: string[];
  type: DiffType;
  leftValue?: unknown;
  rightValue?: unknown;
  leftType?: ValueType;
  rightType?: ValueType;
  children?: DiffNode[];
}

export interface TypeChange {
  path: string[];
  from: ValueType;
  to: ValueType;
}

export interface DiffStats {
  added: number;
  removed: number;
  changed: number;
  typeChanged: number;
  unchanged: number;
}

export interface DiffResult {
  root: DiffNode;
  typeChanges: TypeChange[];
  stats: DiffStats;
}

export interface ParseResult {
  success: true;
  format: DataFormat;
  data: unknown;
}

export interface ParseError {
  success: false;
  format: DataFormat;
  error: string;
}

export type ParseOutput = ParseResult | ParseError;

export interface SchemaProperty {
  name: string;
  type: string;
  optional: boolean;
  children?: SchemaProperty[];
}

export interface InferredSchema {
  typescript: string;
  properties: SchemaProperty[];
}
