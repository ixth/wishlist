import type { Filter, Wish } from '../types.ts';
import Filters from './Filters.tsx';

interface Props {
  wishes: Wish[];
  filter: Filter;
}

export default function Header({ wishes, filter }: Props) {
  return (
    <header>
      <h1>Wishlist</h1>
      {wishes.length > 0 && <Filters wishes={wishes} filter={filter} />}
    </header>
  );
}
