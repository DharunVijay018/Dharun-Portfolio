import { availableAssets } from 'virtual:available-assets';

const IMAGE_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.webp', '.avif', '.svg'];

function stripExtension(assetPath: string): string {
  const lastDot = assetPath.lastIndexOf('.');
  const lastSlash = assetPath.lastIndexOf('/');
  if (lastDot > lastSlash) {
    return assetPath.slice(0, lastDot);
  }
  return assetPath;
}

const normalizedMap = new Map<string, string>();
const stemMap = new Map<string, string[]>();

for (const assetPath of availableAssets) {
  normalizedMap.set(assetPath.toLowerCase(), assetPath);
  const stem = stripExtension(assetPath).toLowerCase();
  const list = stemMap.get(stem) ?? [];
  list.push(assetPath);
  stemMap.set(stem, list);
}

/**
 * Resolves a portfolio asset path against files discovered in `public/assets/`.
 * Supports exact matches, case-insensitive matches, and extension-agnostic
 * lookups (e.g. `.jpg` matching `.jpeg` or `.png` on disk).
 */
export function resolveAssetPath(requestedPath: string): string | null {
  if (!requestedPath) return null;

  if (availableAssets.has(requestedPath)) {
    return requestedPath;
  }

  const lower = requestedPath.toLowerCase();
  const exactInsensitive = normalizedMap.get(lower);
  if (exactInsensitive) {
    return exactInsensitive;
  }

  const stem = stripExtension(lower);
  const candidates = stemMap.get(stem);
  if (!candidates || candidates.length === 0) {
    return null;
  }

  for (const ext of IMAGE_EXTENSIONS) {
    const preferred = candidates.find((c) => c.toLowerCase().endsWith(ext));
    if (preferred) {
      return preferred;
    }
  }

  return candidates[0];
}
