import { useState } from 'react';
import { ImageOff, RefreshCw } from 'lucide-react';
import { assetUrl } from '../../utils/assets';

interface SmartImageProps extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, 'onError' | 'loading'> {
  src: string;
  alt: string;
  aspect?: string;
  priority?: boolean;
  className?: string;
  containerClassName?: string;
}

/**
 * Image with a skeleton, a graceful failure state and a real retry.
 * Generated assets are local, so failures usually indicate a missing path.
 */
export const SmartImage = ({
  src,
  alt,
  aspect,
  priority = false,
  className = '',
  containerClassName = '',
  ...rest
}: SmartImageProps) => {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>('loading');
  const [attempt, setAttempt] = useState(0);
  const resolvedSrc = attempt > 0 ? `${assetUrl(src)}${src.includes('?') ? '&' : '?'}retry=${attempt}` : assetUrl(src);

  const retry = () => {
    setStatus('loading');
    setAttempt((value) => value + 1);
  };

  return (
    <div
      className={`smart-image ${status === 'loaded' ? 'is-loaded' : ''} ${containerClassName}`}
      style={aspect ? { aspectRatio: aspect } : undefined}
    >
      {status !== 'error' && (
        <img
          key={resolvedSrc}
          src={resolvedSrc}
          alt={alt}
          className={className}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
          {...rest}
        />
      )}
      {status === 'loading' && <span className="smart-image__skeleton" aria-hidden="true" />}
      {status === 'error' && (
        <div className="smart-image__fallback" role="img" aria-label={`${alt} — image could not be loaded`}>
          <span className="smart-image__fallback-mark" aria-hidden="true">G</span>
          <ImageOff size={18} aria-hidden="true" />
          <p>Image unavailable</p>
          <button type="button" className="text-link" onClick={retry}>
            <RefreshCw size={13} aria-hidden="true" /> Retry
          </button>
        </div>
      )}
    </div>
  );
};
