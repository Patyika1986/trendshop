export interface Product {
  id: string;
  title: string;
  price: number;
  category: string;
  description: string;
  image: string; // externer Bildlink ok
  rating?: number; // 0-5
  tags?: string[];
}