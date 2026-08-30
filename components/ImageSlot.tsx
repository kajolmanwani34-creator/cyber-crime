import { cn } from '@/lib/utils';
import slots from '@/data/slots.json';

type SlotState = { src: string; s: number; x: number; y: number };
const SLOTS = slots as Record<string, SlotState>;

export type ImageSlotProps = {
  /** Slot id from the design canvas — resolves to an exported asset. */
  id?: string;
  /** Direct source, used when a slot has no exported asset. */
  src?: string;
  alt?: string;
  /** Shown when neither a slot asset nor a src is available. */
  placeholder?: string;
  shape?: 'rect' | 'rounded' | 'circle';
  radius?: number;
  fit?: 'cover' | 'contain';
  className?: string;
  style?: React.CSSProperties;
};

/**
 * Port of the canvas `<image-slot>` element: an image cropped to the frame,
 * preserving the pan and zoom recorded when the design was composed. With no
 * asset it degrades to a labelled dashed frame rather than a broken image.
 */
export default function ImageSlot({
  id,
  src,
  alt,
  placeholder,
  shape = 'rect',
  radius = 10,
  fit = 'cover',
  className,
  style,
}: ImageSlotProps) {
  const slot = id ? SLOTS[id] : undefined;
  const source = src || slot?.src;

  const frame = cn(
    'relative overflow-hidden',
    shape === 'circle' && 'rounded-full',
    source ? 'bg-transparent' : 'bg-bg-soft-100',
    className,
  );
  /* `radius` is a caller-supplied number, so it cannot become a class. */
  const frameStyle: React.CSSProperties =
    shape === 'rounded' ? { borderRadius: radius, ...style } : style ?? {};

  if (!source) {
    return (
      <div
        className={cn(frame, 'flex items-center justify-center border border-dashed border-stroke-sub-300 p-2')}
        style={frameStyle}
        aria-hidden={!placeholder}
      >
        <span className="text-pretty text-center text-label-2xs font-normal text-text-soft-400">
          {placeholder}
        </span>
      </div>
    );
  }

  /* The canvas recorded a pan (x/y) and zoom (s) per slot. Replaying those as a
     `transform` was wrong twice over: on a `cover` photo a 25–38% translate
     shoves the picture clean out of its frame, and on a `contain` logo a scale
     grows the rendered box past the frame, so a row of 36px marks came out at
     36, 45, 46 and 66px. Pan is an object-position instead, and a `contain`
     mark simply fits its box. */
  const pan =
    fit === 'cover'
      ? {
          objectPosition: `${clampPercent(50 + (slot?.x ?? 0))}% ${clampPercent(
            50 + (slot?.y ?? 0),
          )}%`,
          transform: (slot?.s ?? 1) > 1.01 ? `scale(${slot?.s})` : undefined,
        }
      : undefined;

  return (
    <div className={frame} style={frameStyle}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={source}
        alt={alt ?? placeholder ?? ''}
        className={cn('block h-full w-full', fit === 'cover' ? 'object-cover' : 'object-contain')}
        /* Pan and zoom recorded per slot — genuinely data-driven geometry. */
        style={pan}
      />
    </div>
  );
}

/** Keep a recorded pan inside the frame it was recorded against. */
function clampPercent(value: number) {
  return Math.max(0, Math.min(100, Math.round(value * 100) / 100));
}
