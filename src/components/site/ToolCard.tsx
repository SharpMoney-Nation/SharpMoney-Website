import Link from 'next/link';
import type { Tool } from '@/lib/calculators';
import { Cover } from './Cover';

export const ToolCard = ({ tool }: { tool: Tool }) => (
  <Link className="tl" href={`/tools/${tool.slug}`} prefetch={false}>
    <Cover slug={tool.slug} />
    {tool.isNew && <span className="new">New</span>}
    <h3>{tool.name}</h3>
    <p>{tool.blurb}</p>
  </Link>
);
