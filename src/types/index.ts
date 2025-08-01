export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  images: string[];
  category: "Men" | "Women" | "Kids" | "Senior" | "Baby";
  sizes: string[];
  rating: number;
  reviews: number;
};
