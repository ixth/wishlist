import { useEffect, useState } from 'react';
import { fetchWishes } from '../lib/api.ts';
import { useHashState } from '../lib/hashState.ts';
import * as styles from '../styles/app.module.css';
import type { Wish } from '../types.ts';
import Header from './Header.tsx';
import WishList from './WishList.tsx';

export default function App() {
  const [wishes, setWishes] = useState<Wish[] | null>(null);
  const [error, setError] = useState<Error | null>(null);
  const filter = useHashState();

  useEffect(() => {
    let cancelled = false;
    fetchWishes()
      .then((data) => !cancelled && setWishes(data))
      .catch(
        (err: unknown) =>
          !cancelled &&
          setError(err instanceof Error ? err : new Error(String(err))),
      );
    return () => {
      cancelled = true;
    };
  }, []);

  let content;
  if (error)
    content = (
      <p className={styles.error}>Failed to load wishes: {error.message}</p>
    );
  else if (!wishes) content = <p className="muted">Loading…</p>;
  else content = <WishList wishes={wishes} filter={filter} />;

  return (
    <>
      <Header wishes={wishes ?? []} filter={filter} />
      <main>{content}</main>
    </>
  );
}
