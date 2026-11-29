/** Daily life told as short illustrated stories, alternating sides on wide screens. */
import type { Topic } from '../../data/area-content';
import { photoRef } from '../../data/media';
import { Reveal, SourceLinks } from '../ui';
import { Figure } from './Lightbox';

export default function LifeStories({ areaId, topics }: { areaId: string; topics: Topic[] }) {
  return (
    <div className="space-y-12">
      {topics.map((t, i) => {
        const picture = photoRef(areaId, t.photo);
        return (
          <Reveal key={t.title}>
            <article className={`grid items-start gap-5 ${picture ? 'md:grid-cols-2 md:gap-8' : ''}`}>
              {picture && <Figure item={picture} className={i % 2 ? 'md:order-2' : ''} />}
              <div className={picture ? '' : 'rounded-md border-l-4 border-terracotta-500 bg-cream/70 p-5'}>
                <p aria-hidden="true" className="m-0 font-display text-4xl text-terracotta-700/50">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="mt-1 mb-2 text-2xl sm:text-3xl">{t.title}</h3>
                <p className="mt-0 max-w-[60ch] text-[1.05rem] leading-[1.75]">{t.text}<SourceLinks ids={t.sources} /></p>
                <p className="mb-0 max-w-[60ch] border-t border-ink/20 pt-2 text-sm leading-relaxed italic">{t.link}</p>
              </div>
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}
