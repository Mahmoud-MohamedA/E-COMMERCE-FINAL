// src/types/product.ts

// Here we define the "shape" of a single product object from the API
export type Product = {
  id: string;
  title: string;
  slug: string;
  imageCover: string;
  category: {
    _id: string;
    name: string;
    slug: string;
    image: string;
  };
  price: number;
  ratingsAverage: number;
  // Add any other fields you might need from the product object
};
export interface Category {
  _id: string;
  name: string;
  slug: string;
  image: string;
  createdAt: string;
  updatedAt: string;
}
