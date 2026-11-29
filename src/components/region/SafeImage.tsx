/**
 * An image that never shows a broken icon: a file that fails to load is replaced once by a drawn illustration,
 * and if even that fails, by a labelled panel. The caller's classes keep the aspect ratio in every state.
 */
import { useState, type ImgHTMLAttributes } from 'react';

const BACKUP = './illustrations/lanskap.svg';

type Props = ImgHTMLAttributes<HTMLImageElement> & { alt: string; src: string; backup?: string };

function Image({ alt, src, backup = BACKUP, className = '', ...rest }: Props) {
  const [step, setStep] = useState<0 | 1 | 2>(0);
  if (step === 2) return <span role="img" aria-label={alt} className={`grid place-items-center bg-forest-900 p-3 text-center text-xs text-ivory ${className}`}>{alt}</span>;
  return (
    <img
      {...rest}
      src={step ? backup : src}
      alt={alt}
      loading={rest.loading ?? 'lazy'}
      decoding="async"
      data-fallback={step ? 'true' : undefined}
      onError={() => setStep(step ? 2 : src === backup ? 2 : 1)}
      className={className}
    />
  );
}

/** Keyed by source, so a new picture starts fresh. */
export default function SafeImage(props: Props) {
  return <Image key={props.src} {...props} />;
}
