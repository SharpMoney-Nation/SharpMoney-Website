import Link from 'next/link';
import type { GuideArticle } from '@/app/guides/articles';
import { Cover } from './Cover';

export function GuideCard({ guide, thumb }: { guide: GuideArticle; thumb?: boolean }) {
  return (
    <Link className="gc" href={`/guides/${guide.slug}`} prefetch={false}>
      <Cover slug={guide.slug} video={guide.video} thumb={thumb} />
      <h3>{guide.title}</h3>
      <p>
        {guide.video ? 'Video + guide · ' : ''}
        {guide.readTime}
      </p>
    </Link>
  );
}
