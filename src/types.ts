export type WishStatus = 'waiting' | 'realized';

export interface Wish {
  id: number;
  title: string;
  status: WishStatus;
  priority: number | null;
  tags: string[];
  url: string | null;
  image_url: string | null;
  price: string | null;
  thanks: string | null;
  description: string | null;
  notes: string[] | null;
}

export interface Filter {
  status: string;
  tag: string | null;
}
