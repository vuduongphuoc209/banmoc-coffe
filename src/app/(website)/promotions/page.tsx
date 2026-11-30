import type { Metadata } from "next";
import { PromotionCard } from "@/components/promotions/PromotionCard";
import { promotions } from "@/data/promotions";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EmptyState } from "@/components/ui/EmptyState";
import { pageContent } from "@/data/pages";

export const metadata: Metadata = {
  title: "Ưu đãi",
  description: pageContent.promotions.description,
  robots: promotions.every((promotion) => promotion.sample)
    ? { index: false, follow: true }
    : undefined,
};

export default function PromotionsPage() {
  const content = pageContent.promotions;
  const activePromotions = promotions.filter(
    (promotion) => promotion.status === "active",
  );
  const pastPromotions = promotions.filter(
    (promotion) => promotion.status === "expired",
  );
  const samplePromotions = promotions.filter(
    (promotion) => promotion.status === "inactive",
  );

  return (
    <Container className="page-section">
      <SectionHeading
        as="h1"
        eyebrow={content.eyebrow}
        title={content.title}
        description={content.description}
      />
      <section aria-labelledby="active-promotions">
        <h2 className="subsection-title" id="active-promotions">{content.active}</h2>
        {activePromotions.length > 0 ? (
          <div className="promotion-grid">
            {activePromotions.map((promotion) => (
              <PromotionCard key={promotion.id} promotion={promotion} />
            ))}
          </div>
        ) : (
          <EmptyState
            title={content.noActiveTitle}
            description={content.noActiveDescription}
          />
        )}
      </section>
      {pastPromotions.length > 0 && (
        <section aria-labelledby="past-promotions" className="promotion-history">
          <h2 className="subsection-title" id="past-promotions">{content.expired}</h2>
          <div className="promotion-grid">
            {pastPromotions.map((promotion) => (
              <PromotionCard key={promotion.id} promotion={promotion} />
            ))}
          </div>
        </section>
      )}
      {samplePromotions.length > 0 && (
        <section aria-labelledby="sample-promotions" className="promotion-history">
          <h2 className="subsection-title" id="sample-promotions">{content.samples}</h2>
          <p className="sample-notice">{content.sampleNotice}</p>
          <div className="promotion-grid">
            {samplePromotions.map((promotion) => (
              <PromotionCard key={promotion.id} promotion={promotion} />
            ))}
          </div>
        </section>
      )}
    </Container>
  );
}
