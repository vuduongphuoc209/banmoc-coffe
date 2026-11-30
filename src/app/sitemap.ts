import type { MetadataRoute } from "next";
import { products } from "../data/products";
import { promotions } from "../data/promotions";

export default function sitemap(): MetadataRoute.Sitemap {
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3006";
    const routes = [
        "/",
        "/menu",
        "/about",
        "/promotions",
        "/gallery",
        "/contact",
        ...products
            .filter((product) => !product.sample)
            .map((product) => `/menu/${product.slug}`),
        ...promotions
            .filter((promotion) => !promotion.sample)
            .map((promotion) => `/promotions/${promotion.slug}`),
    ];

    return routes.map((route) => ({
        url: new URL(route, siteUrl).toString(),
        changeFrequency: "monthly",
        priority: route === "/" ? 1 : 0.6,
    }));
}
