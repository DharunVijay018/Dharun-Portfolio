import { useState } from 'react';
import type { AssetSpec } from '../data/portfolioData';
import { resolveAssetPath } from '../utils/assets';

interface AssetSlotProps {
  asset: AssetSpec;
  priority?: boolean;
  interactive?: boolean;
  slotLabel?: string;
  onInspect?: (resolvedSrc: string, asset: AssetSpec) => void;
  className?: string;
}

/**
 * Renders a verified asset from `public/assets/` using extension-agnostic manifest
 * resolution, preserving each image's natural aspect ratio and composition.
 */
export function AssetSlot({
  asset,
  priority = false,
  interactive = true,
  slotLabel = 'Asset Frame',
  onInspect,
  className = '',
}: AssetSlotProps) {
  const [failed, setFailed] = useState(false);
  const resolvedSrc = resolveAssetPath(asset.path);
  const canRenderImage = Boolean(resolvedSrc) && !failed;
  const isContain = asset.fit === 'contain';

  const slotStyle: React.CSSProperties = {
    aspectRatio: asset.aspectRatio,
    ...(asset.maxWidthPx ? { maxWidth: `${asset.maxWidthPx}px` } : {}),
  };

  const content = (
    <div
      className={`asset-slot ${interactive ? 'asset-slot--interactive' : ''} ${
        isContain ? 'asset-slot--contain' : ''
      } ${className}`.trim()}
      style={slotStyle}
    >
      {canRenderImage && resolvedSrc ? (
        <>
          <img
            src={resolvedSrc}
            alt={asset.alt}
            className="asset-slot__img"
            style={{
              objectFit: asset.fit ?? 'cover',
              objectPosition: asset.objectPosition ?? 'center',
            }}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            onError={() => setFailed(true)}
          />
          {onInspect && (
            <span className="asset-slot__inspect-pill" aria-hidden="true">
              Inspect ↗
            </span>
          )}
        </>
      ) : (
        <div
          className="asset-slot__placeholder asset-slot__corners"
          role="img"
          aria-label={`${asset.alt} — awaiting asset file ${asset.filename}`}
        >
          <div className="asset-slot__meta-top">
            <span className="asset-slot__badge">{slotLabel}</span>
            <span className="asset-slot__dims">{asset.recommendedSize}</span>
          </div>

          <div className="asset-slot__center">
            <span className="asset-slot__caption">{asset.caption}</span>
            <code className="asset-slot__filename">public{asset.path}</code>
          </div>

          <div className="asset-slot__hint">
            Place image at path above — auto-detected on build
          </div>
        </div>
      )}
    </div>
  );

  if (canRenderImage && resolvedSrc && onInspect) {
    return (
      <button
        type="button"
        className="asset-slot-trigger"
        style={asset.maxWidthPx ? { maxWidth: `${asset.maxWidthPx}px` } : undefined}
        onClick={() => onInspect(resolvedSrc, asset)}
        aria-label={`Inspect ${asset.caption} in full view`}
      >
        {content}
      </button>
    );
  }

  return content;
}
