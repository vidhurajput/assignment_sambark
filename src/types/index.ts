export type SortOption = 'default' | 'price-asc' | 'price-desc';

export type Category = {
  id: number;
  name: string;
  slug: string;
  image: string;
};

export type Product = {
  id: number;
  title: string;
  price: number;
  description: string;
  images: string[];
  category: Category;
};

export type CartItem = {
  id: number;
  title: string;
  price: number;
  image: string;
  quantity: number;
};
