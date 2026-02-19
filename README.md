# API Diff Tracker

A browser-based utility for comparing API responses with visual diff output, type change detection, and TypeScript schema inference.

**Live Demo:** [https://api-diff-tracker.vercel.app](https://api-diff-tracker.vercel.app)

---

## Features

- **Auto-Format Detection** - Automatically detects JSON, YAML, and XML formats
- **Structural Diff** - Visual comparison showing added, removed, and changed fields
- **Type Change Detection** - Highlights when field types change (e.g., `number → string`)
- **TypeScript Schema Inference** - Generates TypeScript interfaces from responses
- **Dark Mode** - Toggle between light and dark themes
- **Keyboard Shortcuts** - `Ctrl/Cmd + Enter` to compare
- **Responsive Design** - Works on desktop and mobile

---

## Screenshots

```
┌─────────────────────────────────────────────────────────────────────┐
│  API Diff Tracker                              [Dark Mode] [GitHub] │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  ┌─────────────────────────┐    ┌─────────────────────────┐        │
│  │ Response A         JSON │    │ Response B         JSON │        │
│  │ {                       │    │ {                       │        │
│  │   "user": {             │    │   "user": {             │        │
│  │     "id": 1,            │    │     "id": "1",          │        │
│  │     "name": "John"      │    │     "name": "John",     │        │
│  │   }                     │    │     "email": "j@x.com"  │        │
│  │ }                       │    │   }                     │        │
│  └─────────────────────────┘    └─────────────────────────┘        │
│                                                                     │
│                    [Compare Responses]                              │
│                                                                     │
├─────────────────────────────────────────────────────────────────────┤
│  Summary: 1 added │ 0 removed │ 0 changed │ 1 type changed         │
├─────────────────────────────────────────────────────────────────────┤
│  {                                                                  │
│    "user": {                                                        │
│      "id": 1 → "1"                        [number → string]        │
│      "name": "John"                       (unchanged)              │
│  +   "email": "j@x.com"                   (added)                  │
│    }                                                                │
│  }                                                                  │
└─────────────────────────────────────────────────────────────────────┘
```

---

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm, yarn, or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/api-diff-tracker.git
cd api-diff-tracker

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

---

## Usage

1. **Paste Responses** - Paste your first API response in the left panel and the second in the right panel
2. **Auto-Detection** - The format (JSON/YAML/XML) is automatically detected
3. **Compare** - Click "Compare Responses" or press `Ctrl+Enter`
4. **Review Diff** - See the structural diff with color-coded changes:
   - Green: Added fields
   - Red: Removed fields
   - Blue: Changed values
   - Amber: Type changes
5. **View Schemas** - Scroll down to see inferred TypeScript interfaces

### Sample Data

Click "Load Sample" to populate both panels with example data demonstrating various diff scenarios.

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | [Next.js 16](https://nextjs.org/) (App Router) |
| Language | [TypeScript](https://www.typescriptlang.org/) (Strict Mode) |
| Styling | [Tailwind CSS 4](https://tailwindcss.com/) |
| Components | [shadcn/ui](https://ui.shadcn.com/) + [Radix UI](https://www.radix-ui.com/) |
| Icons | [Lucide React](https://lucide.dev/) |
| YAML Parser | [yaml](https://www.npmjs.com/package/yaml) |
| XML Parser | [xml2js](https://www.npmjs.com/package/xml2js) |
| Deployment | [Vercel](https://vercel.com/) |

---

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        UI Layer                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────┐   │
│  │ Input Panel  │  │ Input Panel  │  │   Diff Viewer    │   │
│  │   (Left)     │  │   (Right)    │  │  (Side-by-side)  │   │
│  └──────────────┘  └──────────────┘  └──────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                      Parser Layer                            │
│  ┌─────────────────────────────────────────────────────┐    │
│  │              Format Auto-Detector                    │    │
│  │   JSON → parse()  │  YAML → yaml.load()  │  XML →   │    │
│  └─────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────┘
                              │
              ┌───────────────┼───────────────┐
              ▼               ▼               ▼
┌──────────────────┐ ┌──────────────┐ ┌──────────────────┐
│   Diff Engine    │ │Schema Inferrer│ │  Type Analyzer   │
│                  │ │              │ │                  │
│ - Added fields   │ │ - Infer TS   │ │ - Detect type    │
│ - Removed fields │ │   interfaces │ │   changes        │
│ - Changed values │ │ - Diff types │ │ - null→value     │
│ - Nested diffs   │ │              │ │ - string→number  │
└──────────────────┘ └──────────────┘ └──────────────────┘
```

---

## Project Structure

```
src/
├── app/
│   ├── page.tsx              # Main application page
│   ├── layout.tsx            # Root layout with metadata
│   └── globals.css           # Tailwind imports and CSS variables
│
├── components/
│   ├── ui/                   # shadcn/ui components
│   │   ├── button.tsx
│   │   ├── textarea.tsx
│   │   ├── tabs.tsx
│   │   ├── badge.tsx
│   │   └── card.tsx
│   │
│   ├── input-panel.tsx       # Input textarea with format detection
│   ├── diff-viewer.tsx       # Main diff display container
│   ├── diff-node.tsx         # Recursive diff tree renderer
│   ├── type-badge.tsx        # Type change indicator badge
│   ├── schema-view.tsx       # TypeScript schema display
│   └── stats-bar.tsx         # Summary statistics bar
│
├── lib/
│   ├── parser/
│   │   ├── index.ts          # Unified parser entry point
│   │   ├── detect.ts         # Format auto-detection
│   │   ├── json.ts           # JSON parser
│   │   ├── yaml.ts           # YAML parser
│   │   └── xml.ts            # XML parser
│   │
│   ├── diff/
│   │   ├── index.ts          # Diff module exports
│   │   ├── structural.ts     # Recursive diff algorithm
│   │   ├── types.ts          # Type detection utilities
│   │   └── utils.ts          # Path and formatting helpers
│   │
│   ├── schema/
│   │   ├── index.ts          # Schema module exports
│   │   ├── infer.ts          # Type inference logic
│   │   └── generate.ts       # TypeScript interface generator
│   │
│   └── utils.ts              # General utilities (cn helper)
│
├── hooks/
│   ├── use-diff.ts           # Main diff state management
│   └── use-debounce.ts       # Input debouncing hook
│
└── types/
    └── index.ts              # Shared TypeScript definitions
```

---

## Core Algorithms

### Format Auto-Detection

```
1. Trim whitespace
2. If starts with '{' or '[' → try JSON.parse
3. If starts with '<' → try XML parser
4. Otherwise → try YAML parser
5. Return { format, data } or { error }
```

### Recursive Diff

```
diff(left, right, path=[]):
  leftType = getType(left)
  rightType = getType(right)

  if leftType !== rightType:
    return { type: 'type_changed', leftType, rightType }

  if isPrimitive(left):
    return left === right ? 'unchanged' : 'changed'

  if isArray(left):
    return diffArrays(left, right, path)

  if isObject(left):
    allKeys = union(keys(left), keys(right))
    children = allKeys.map(k => diff(left[k], right[k], [...path, k]))
    return { children }
```

### TypeScript Inference

```
infer(value, name='Root'):
  if type === 'null': return 'null'
  if type === 'string': return 'string'
  if type === 'number': return 'number'
  if type === 'boolean': return 'boolean'

  if type === 'array':
    elementTypes = value.map(v => infer(v))
    return `(${union(elementTypes)})[]`

  if type === 'object':
    props = entries(value).map(([k, v]) =>
      `  ${k}: ${infer(v)};`
    )
    return `interface ${name} {\n${props.join('\n')}\n}`
```

---

## Scripts

```bash
# Development
npm run dev          # Start dev server with hot reload

# Production
npm run build        # Create optimized production build
npm start            # Start production server

# Code Quality
npm run lint         # Run ESLint
```

---

## Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

The project is configured for automatic deployments on Vercel with:
- Next.js auto-detection
- Turbopack builds
- Edge network distribution

### Other Platforms

The app can be deployed to any platform supporting Next.js:
- **Netlify**: Add `netlify.toml` with Next.js plugin
- **AWS Amplify**: Auto-detects Next.js
- **Docker**: Use `next build && next start`

---

## API Reference

### Types

```typescript
type DiffType = 'added' | 'removed' | 'changed' | 'unchanged' | 'type_changed';
type DataFormat = 'json' | 'yaml' | 'xml' | 'unknown';
type ValueType = 'string' | 'number' | 'boolean' | 'null' | 'array' | 'object';

interface DiffNode {
  key: string;
  path: string[];
  type: DiffType;
  leftValue?: unknown;
  rightValue?: unknown;
  leftType?: ValueType;
  rightType?: ValueType;
  children?: DiffNode[];
}

interface DiffResult {
  root: DiffNode;
  typeChanges: TypeChange[];
  stats: DiffStats;
}
```

### Parser

```typescript
import { parse, detectFormat } from '@/lib/parser';

// Auto-detect and parse
const result = await parse(inputString);

// Detect format only
const format = detectFormat(inputString); // 'json' | 'yaml' | 'xml' | 'unknown'
```

### Diff Engine

```typescript
import { computeDiff } from '@/lib/diff';

const { root, typeChanges, stats } = computeDiff(leftData, rightData);
```

### Schema Generator

```typescript
import { generateSchema, generateInterface } from '@/lib/schema';

const schema = generateSchema(data, 'ResponseType');
// schema.typescript = "interface ResponseType { ... }"
```

---

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## License

MIT License - see [LICENSE](LICENSE) for details.

---

## Acknowledgments

- [shadcn/ui](https://ui.shadcn.com/) for the beautiful component library
- [Radix UI](https://www.radix-ui.com/) for accessible primitives
- [Lucide](https://lucide.dev/) for the icon set
