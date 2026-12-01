import Image from "next/image";
import Link from "next/link";
import type { Promotion } from "@/types/promotion";
import { Badge } from "@/components/ui/Badge";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { EyeOutlined } from "@ant-design/icons/es/icons/index";

export function PromotionCard({
    promotion,
    featured = false,
}: {
    promotion: Promotion;
    featured?: boolean;
}) {
    const statusLabel =
        promotion.status === "active"
            ? "Đang diễn ra"
            : promotion.status === "expired"
              ? "Đã kết thúc"
              : "Chưa áp dụng";

    return (
        <article
            className={`promotion-card${featured ? " promotion-card--featured" : ""}`}
        >
            <Link
                aria-label={`Xem chi tiết: ${promotion.title}`}
                className="promotion-card__media"
                href={`/promotions/${promotion.slug}`}
            >
                {promotion.image ? (
                    <Image
                        alt=""
                        fill
                        sizes="(max-width: 760px) 100vw, 50vw"
                        src={promotion.image}
                    />
                ) : (
                    <ImagePlaceholder
                        className="promotion-card__placeholder"
                        decorative
                        label="Ảnh chương trình sẽ được cập nhật"
                    />
                )}
                <Badge className="promotion-card__badge" tone="muted">
                    {promotion.sample ? "BẢN MẪU" : statusLabel}
                </Badge>
            </Link>
            <div className="promotion-card__content">
                <p className="eyebrow">{statusLabel}</p>
                <h3>
                    <Link href={`/promotions/${promotion.slug}`}>
                        {promotion.title}
                    </Link>
                </h3>
                <p>{promotion.description}</p>
                {promotion.validUntil && (
                    <p className="promotion-card__validity">
                        Đến hết{" "}
                        <time dateTime={promotion.validUntil}>
                            {promotion.validUntil}
                        </time>
                    </p>
                )}
                <Link
                    className="text-link"
                    href={`/promotions/${promotion.slug}`}
                >
                    Xem thông tin{" "}
                    <span aria-hidden="true">
                        <EyeOutlined />
                    </span>
                </Link>
            </div>
        </article>
    );
}
