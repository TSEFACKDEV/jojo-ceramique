export interface Product {
  id: number;
  name: string;
  collection: string;
  supplier: string;
  image: string;
  description: string;
  category: string;
}

export interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
  image: string;
}

export interface Supplier {
  id: number;
  name: string;
  logo: string;
  website: string;
  description: string;
}