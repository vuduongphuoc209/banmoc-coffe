export const productCategoryIds = ["coffee", "tea", "juice", "other"] as const;

export type ProductCategoryId = (typeof productCategoryIds)[number];

export interface ProductCategory {
    id: "all" | ProductCategoryId;
    label: string;
}
