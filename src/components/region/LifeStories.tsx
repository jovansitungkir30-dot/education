/** Daily life told as short picture stories, alternating sides on wide screens. */
import type { Topic } from '../../data/area-content';
import { lifePicture } from '../../data/media';
import { Reveal, SourceLinks } from '../ui';
import { Figure } from './Lightbox';

export default function LifeStories({ areaId, topics }: { areaId: string; topics: Topic[] }) {
  return (
    <div className="space-y-12">
      {topics.map((t, i) => (
        <Reveal key={t.title}>
          <article className="grid items-start gap-5 md:grid-cols-2 md:gap-8">
            <Figure item={lifePicture(areaId, t)!} className={i % 2 ? 'md:order-2' : ''} />
            <div>
              <h3 className="mt-0 mb-2 text-2xl sm:text-3xl">{t.title}</h3>
              <p className="my-0 max-w-[60ch] text-lg leading-(--leading-reading)">{t.text}<SourceLinks ids={t.sources} /></p>
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
