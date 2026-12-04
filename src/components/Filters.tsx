import { href } from '../lib/hashState.ts';
import * as styles from '../styles/filters.module.css';
import type { Filter, Wish, WishStatus } from '../types.ts';

const STATUSES: [WishStatus, string][] = [
  ['waiting', 'Wanted'],
  ['realized', 'Received'],
];

export default function Filters({
  wishes,
  filter,
}: {
  wishes: Wish[];
  filter: Filter;
}) {
  const counts: Partial<Record<string, number>> = {};
  for (const w of wishes) counts[w.status] = (counts[w.status] || 0) + 1;

  const tags = [
    ...new Set(
      wishes.filter((w) => w.status === filter.status).flatMap((w) => w.tags),
    ),
  ].sort();

  return (
    <nav>
      <div className={styles.tabs}>
        {STATUSES.map(([status, label]) => (
          <a
            key={status}
            href={href(filter, { status, tag: null })}
            className={status === filter.status ? styles.active : undefined}
          >
            {label} ({counts[status] || 0})
          </a>
        ))}
      </div>
      {tags.length > 0 && (
        <div className={styles.tags}>
          <a
            href={href(filter, { tag: null })}
            className={filter.tag ? undefined : styles.active}
          >
            all
          </a>
          {tags.map((t) => (
            <a
              key={t}
              href={href(filter, { tag: t })}
              className={t === filter.tag ? styles.active : undefined}
            >
              #{t}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
