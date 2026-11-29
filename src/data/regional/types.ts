import type { Link, Sight, Topic } from '../area-content';
import type { CustomId, FoodId } from '../heritage';
import type { SourceId } from '../sources';

/** Material added to one area on top of its original entry. */
export interface Enrichment {
  /** One or two sentences on what sets the area apart. */
  identity: string;
  /** Short landscape characteristics for the header. */
  terrain: string[];
  /** Replaces the original list of places. */
  places: Sight[];
  /** Appended to the original links. */
  traditions?: Link<CustomId>[];
  foods?: Link<FoodId>[];
  /** How environment, work, and custom meet in daily life. */
  life: Topic[];
}

/**
 * `photo` is a key in atlas-photos.json, `own:N` for the Nth photo already filed under the area,
 * or `pic:ID` for a photo in photos.json.
 */
export const place = (name: string, kind: string, where: string, text: string, why: string, sources: SourceId[], photo?: string): Sight => ({ name, kind, where, text, why, sources, photo });
export const topic = (title: string, text: string, link: string, sources: SourceId[], photo?: string): Topic => ({ title, text, link, sources, photo });
