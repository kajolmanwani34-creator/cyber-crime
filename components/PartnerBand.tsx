import ImageSlot from './ImageSlot';
import { PARTNER_LOGOS } from '@/data/nav';

/** Slow marquee of partner marks, shown below the volunteer login. */
export default function PartnerBand() {
  const run = (idKey: 'id' | 'altId') => (
    <div className="flex items-center gap-14 px-7 py-5.5">
      {PARTNER_LOGOS.map((l) => (
        <div key={l[idKey]} className="h-16 w-37.5 shrink-0 opacity-85">
          <ImageSlot
            id={l[idKey]}
            fit="contain"
            placeholder={l.name}
            alt={l.name}
            className="h-full w-full"
          />
        </div>
      ))}
    </div>
  );

  return (
    <div className="overflow-hidden border-t border-stroke-soft-200 bg-bg-weak-25">
      <div className="flex overflow-hidden">
        <div data-logo-track="" className="flex w-max">
          {run('id')}
          {run('altId')}
        </div>
      </div>
    </div>
  );
}
