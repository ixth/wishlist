import { useState } from 'react';
import { href } from '../lib/hashState.ts';
import * as styles from '../styles/wish.module.css';
import type { Filter, Wish as WishData } from '../types.ts';

function Thumb({ url }: { url: string | null }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={styles.thumb}>
      {url && !failed && (
        <img src={url} alt="" loading="lazy" onError={() => setFailed(true)} />
      )}
    </div>
  );
}

export default function Wish({
  wish: w,
  filter,
}: {
  wish: WishData;
  filter: Filter;
}) {
  return (
    <li className={styles.wish}>
      <Thumb url={w.image_url} />
      <div className={styles.body}>
        <h2>
          {w.url ? (
            <a href={w.url} target="_blank" rel="noopener noreferrer">
              {w.title}
            </a>
          ) : (
            w.title
          )}
        </h2>
        <div className={styles.meta}>
          <span className={styles.priority} title={`Priority ${w.priority}`}>
            {'★'.repeat(w.priority || 0)}
          </span>
          {w.price && <span className={styles.price}>{w.price}</span>}
          {w.tags.map((t) => (
            <a key={t} className={styles.tag} href={href(filter, { tag: t })}>
              #{t}
            </a>
          ))}
        </div>
        {w.description && <p>{w.description}</p>}
        {w.notes && w.notes.length > 0 && (
          <ul className={styles.notes}>
            {w.notes.map((n, i) => (
              <li key={i}>{n}</li>
            ))}
          </ul>
        )}
        {w.thanks && <p className={styles.thanks}>{w.thanks}</p>}
      </div>
    </li>
  );
}
