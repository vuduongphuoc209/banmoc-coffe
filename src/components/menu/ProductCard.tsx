import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types/product";

import { formatPrice } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";

export function ProductCard({ product }: { product: Product }) {
    return (
        <article className="product-card">
            <Link
                aria-label={`Xem chi tiết ${product.name}`}
                className="product-card__media"
                href={`/menu/${product.slug}`}
            >
                {product.image ? (
                    <Image
                        alt={product.name}
                        fill
                        sizes="(max-width: 720px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        src={product.image}
                    />
                ) : (
                    <ImagePlaceholder
                        className="product-card__placeholder"
                        decorative
                        label="Ảnh món sẽ được cập nhật"
                    />
                )}
                {product.badge && (
                    <Badge className="product-card__badge">
                        {product.badge}
                    </Badge>
                )}
            </Link>
            <div className="product-card__body">
                <div className="product-card__copy">
                    <h3>
                        <Link href={`/menu/${product.slug}`}>
                            {product.name}
                        </Link>
                    </h3>
                    <p>{product.description}</p>
                </div>
                <div className="product-card__meta">
                    <span>{formatPrice(product.price)}</span>
                    <span aria-label="Thông tin mẫu, chưa phải món bán thực tế">
                        {product.sample
                            ? "SAMPLE"
                            : product.available
                              ? "CÓ SẴN"
                              : "TẠM HẾT"}
                    </span>
                </div>
            </div>
        </article>
    );
}
