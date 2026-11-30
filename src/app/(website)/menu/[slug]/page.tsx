import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";

import { products } from "@/data/products";
import { productCategories } from "@/data/categories";
import { pageContent } from "@/data/pages";

import { formatPrice } from "@/lib/utils";

import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { Badge } from "@/components/ui/Badge";
import { MenuList } from "@/components/menu/MenuList";

export function generateStaticParams() {
    return products.map((product) => ({
        slug: product.slug,
    }));
}

export async function generateMetadata({ params }: PageProps<"/menu/[slug]">) {
    const { slug } = await params;

    const product = products.find((item) => item.slug === slug);

    if (!product) {
        return {
            title: "Không tìm thấy món",
        };
    }

    return {
        title: product.name,
        description: product.description,

        robots: product.sample
            ? {
                  index: false,
                  follow: true,
              }
            : undefined,

        openGraph: {
            title: `${product.name} | Bản Mộc Coffee`,
            description: product.description,
            images: product.image
                ? [
                      {
                          url: product.image,
                          alt: product.imageAlt ?? product.name,
                      },
                  ]
                : undefined,
        },
    };
}

export default async function MenuItemPage({
    params,
}: PageProps<"/menu/[slug]">) {
    const { slug } = await params;

    const content = pageContent.productDetail;

    const item = products.find((product) => product.slug === slug);

    if (!item) notFound();

    const category = productCategories.find(
        (category) => category.id === item.category,
    );

    const relatedProducts = products
        .filter(
            (product) =>
                product.id !== item.id &&
                product.category === item.category &&
                (product.available || product.sample),
        )
        .slice(0, 3);

    const productStatus = item.available ? "available" : "unavailable";

    return (
        <>
            <article className="detail-page container">
                {/* Product image */}
                <div className="detail-page__image">
                    {item.image ? (
                        <Image
                            src={item.image}
                            alt={
                                item.imageAlt ??
                                `Hình ảnh ${item.name} tại Bản Mộc Coffee`
                            }
                            fill
                            priority
                            sizes="(max-width: 760px) 100vw, 50vw"
                            className="object-cover"
                        />
                    ) : (
                        <ImagePlaceholder
                            className="detail-page__placeholder"
                            decorative
                            label="Ảnh món sẽ được cập nhật"
                        />
                    )}
                </div>

                {/* Product information */}
                <div className="detail-page__content">
                    <p className="eyebrow">{category?.label ?? "THỰC ĐƠN"}</p>

                    {/* Status badges */}
                    <div className="detail-page__badges">
                        <Badge>
                            {productStatus === "available"
                                ? "CÓ SẴN"
                                : "TẠM HẾT"}
                        </Badge>

                        {item.sample && <Badge>DỮ LIỆU MẪU</Badge>}

                        {item.badge && <Badge>{item.badge}</Badge>}
                    </div>

                    <h1>{item.name}</h1>

                    <p>{item.description}</p>

                    {/* Price */}
                    <p className="detail-page__price">
                        {item.price !== null
                            ? formatPrice(item.price)
                            : "Giá đang cập nhật"}
                    </p>

                    {/* Sample notice */}
                    {item.sample && (
                        <p className="sample-notice">{content.sampleNotice}</p>
                    )}

                    {/* Back to menu */}
                    <Link className="button button--outline" href="/menu">
                        {content.backLink}
                    </Link>
                </div>
            </article>

            {/* Related products */}
            {relatedProducts.length > 0 && (
                <section className="related-products container">
                    <h2>{content.relatedTitle}</h2>

                    <MenuList items={relatedProducts} />
                </section>
            )}
        </>
    );
}
