import type { Metadata } from "next";
import { MenuFilter } from "../../../components/menu/MenuFilter";
import { Container } from "../../../components/ui/Container";
import { SectionHeading } from "../../../components/ui/SectionHeading";
import { products } from "../../../data/products";
import { productCategories } from "../../../data/categories";
import { pageContent } from "../../../data/pages";

export const metadata: Metadata = {
    title: "Thực đơn",
    description: pageContent.menu.description,
    robots: products.every((product) => product.sample)
        ? { index: false, follow: true }
        : undefined,
};

export default function MenuPage() {
    const content = pageContent.menu;

    return (
        <Container className="page-section">
            <SectionHeading
                as="h1"
                eyebrow={content.eyebrow}
                title={content.title}
                description={content.description}
            />
            <MenuFilter items={products} categories={productCategories} />
        </Container>
    );
}
