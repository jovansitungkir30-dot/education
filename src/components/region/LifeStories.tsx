/** Daily life told as short illustrated stories, alternating sides on wide screens. */
import { useMemo } from 'react';
import type { Topic } from '../../data/area-content';
import { substitute } from '../../data/fallbacks';
import { COLLECTION, photoRef } from '../../data/media';
import { Reveal, SourceLinks } from '../ui';
import { Figure } from './Lightbox';

export default function LifeStories({ areaId, topics }: { areaId: string; topics: Topic[] }) {
  const pictures = useMemo(() => {
    const taken = new Set<string>();
    return topics.map((t) => photoRef(areaId, t.photo) ?? COLLECTION[areaId]?.find((p) => p.spot === t.title) ?? substitute(areaId, t.title, taken));
  }, [areaId, topics]);
  return (
    <div className="space-y-12">
      {topics.map((t, i) => (
        <Reveal key={t.title}>
          <article className="grid items-start gap-5 md:grid-cols-2 md:gap-8">
            <Figure item={pictures[i]} className={i % 2 ? 'md:order-2' : ''} />
            <div>
              <h3 className="mt-0 mb-2 text-2xl sm:text-3xl">{t.title}</h3>
              <p className="my-0 max-w-[60ch] text-[1.05rem] leading-[1.75]">{t.text}<SourceLinks ids={t.sources} /></p>
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
