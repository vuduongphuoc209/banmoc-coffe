import type { ProductCategoryId } from "./category";

export interface Product {
    id: string;
    slug: string;
    name: string;
    description: string;
    price: number | null;
    image: string | null;
    imageAlt?: string;
    category: ProductCategoryId;
    badge?: string | null;
    featured: boolean;
    available: boolean;
    sample: boolean;
}
