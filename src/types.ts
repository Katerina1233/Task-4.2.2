export type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
  category: 'vegetables' | 'fruits' | 'nuts';
};

export type CartItem = {
  product: Product;
  quantity: number;
};
