import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { promotions } from "@/data/promotions";
import { pageContent } from "@/data/pages";
import { Badge } from "@/components/ui/Badge";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";

type Props = PageProps<"/promotions/[slug]">;

export function generateStaticParams() {
  return promotions.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const promotion = promotions.find((item) => item.slug === slug);

  if (!promotion) return { title: "Không tìm thấy chương trình" };

  return {
    title: promotion.title,
    description: promotion.description,
    robots: promotion.sample ? { index: false, follow: true } : undefined,
    openGraph: {
      title: `${promotion.title} | Bản Mộc Coffee`,
      description: promotion.description,
      images: promotion.image ? [promotion.image] : [],
    },
  };
}

export default async function PromotionDetailPage({ params }: Props) {
  const content = pageContent.promotions;
  const { slug } = await params;
  const promotion = promotions.find((item) => item.slug === slug);

  if (!promotion) notFound();

  const statusLabel =
    promotion.status === "active"
      ? "Đang diễn ra"
      : promotion.status === "expired"
        ? "Đã kết thúc"
        : "Chưa áp dụng";

  return (
    <article className="detail-page detail-page--promotion container">
      <div className="detail-page__image">
        {promotion.image ? (
          <Image
            alt=""
            fill
            priority
            sizes="(max-width: 760px) 100vw, 50vw"
            src={promotion.image}
          />
        ) : (
          <ImagePlaceholder
            className="detail-page__placeholder"
            decorative
            label="Ảnh chương trình sẽ được cập nhật"
          />
        )}
      </div>
      <div className="detail-page__content">
        <p className="eyebrow">{content.detailEyebrow}</p>
        <Badge tone={promotion.status === "active" ? "active" : "muted"}>
          {promotion.sample ? "BẢN MẪU" : statusLabel}
        </Badge>
        <h1>{promotion.title}</h1>
        <p>{promotion.description}</p>
        {promotion.validUntil && (
          <p className="promotion-card__validity">
            Thời hạn: <time dateTime={promotion.validUntil}>{promotion.validUntil}</time>
          </p>
        )}
        {promotion.conditions && (
          <div className="promotion-conditions">
            <h2>Điều kiện áp dụng</h2>
            <p>{promotion.conditions}</p>
          </div>
        )}
        {promotion.sample && (
          <p className="sample-notice">{content.detailSampleNotice}</p>
        )}
        <Link className="button button--outline" href="/promotions">
          {content.backLink}
        </Link>
      </div>
    </article>
  );
}
