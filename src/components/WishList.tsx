import * as styles from '../styles/app.module.css';
import type { Filter, Wish as WishData } from '../types.ts';
import Wish from './Wish.tsx';

export default function WishList({
  wishes,
  filter,
}: {
  wishes: WishData[];
  filter: Filter;
}) {
  const list = wishes
    .filter(
      (w) =>
        w.status === filter.status &&
        (!filter.tag || w.tags.includes(filter.tag)),
    )
    .sort((a, b) => (b.priority || 0) - (a.priority || 0));

  if (!list.length) return <p className="muted">Nothing here.</p>;

  return (
    <ul className={styles.wishes}>
      {list.map((w) => (
        <Wish key={w.id} wish={w} filter={filter} />
      ))}
    </ul>
  );
}
