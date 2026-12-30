import { COVERS, COVER_DEFS } from '@/data/covers';
import { Zig } from './bits';

/** Colors every cover uses. Put it on a page once, before the first cover. */
export const CoverDefs = () => (
  <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" dangerouslySetInnerHTML={{ __html: `<defs>${COVER_DEFS}</defs>` }} />
);

const Play = () => (
  <span className="play">
    <svg viewBox="0 0 12 14" fill="currentColor" aria-hidden="true">
      <path d="M1 1.2v11.6a.8.8 0 001.2.7l9-5.8a.8.8 0 000-1.4l-9-5.8A.8.8 0 001 1.2z" />
    </svg>
  </span>
);

/** The drawn cover for a guide or calculator. With `video`, the YouTube picture instead. */
export function Cover({ slug, video, thumb }: { slug: string; video?: string; thumb?: boolean }) {
  if (thumb && video)
    return (
      <span className="cv">
        <img src={`/img/guides/${video}.webp`} alt="" loading="lazy" width={640} height={360} />
        <Play />
      </span>
    );
  return (
    <span className="cv a">
      <Zig />
      <svg className="ar" viewBox="0 0 320 180" aria-hidden="true" dangerouslySetInnerHTML={{ __html: COVERS[slug]?.() ?? '' }} />
      {video && <Play />}
    </span>
  );
}
