export const productCategoryIds = ["coffee", "yogurt", "tea", "juice"] as const;

export type ProductCategoryId = (typeof productCategoryIds)[number];

export interface ProductCategory {
    id: "all" | ProductCategoryId;
    label: string;
}
