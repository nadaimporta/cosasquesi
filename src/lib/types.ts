export type Category =
  | "tech"
  | "hogar"
  | "workspace"
  | "carry"
  | "libros"
  | "comics"
  | "lifestyle"
  | "relojes"
  | "viaje"
  | "moda"
  | "hedonismos";

export interface ProductImage {
  src: string;
  alt: string;
}

export interface Product {
  id: string;
  slug: string;
  brand: string;
  name: string;
  description: string;
  subtitle?: string;
  category: Category;
  tags: string[];
  price: number;
  originalPrice?: number;
  currency: string;
  amazonAsin?: string;
  url?: string;
  images: ProductImage[];
  staffPick: boolean;
  publishedAt: string;
  updatedAt?: string;
  /** Solo true en modo borrador local: producto sin marcar como Publicado. */
  draft?: boolean;
}

export interface Collection {
  id: string;
  slug: string;
  title: string;
  description: string;
  coverImage: string;
  publishedAt: string;
  productIds: string[];
}

export interface CollectionWithProducts extends Collection {
  products: Product[];
}
