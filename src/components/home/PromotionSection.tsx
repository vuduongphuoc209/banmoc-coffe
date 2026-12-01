import { PromotionCard } from "../../components/promotions/PromotionCard";
import { EmptyState } from "../../components/ui/EmptyState";
import { SectionHeading } from "../../components/ui/SectionHeading";
import { SectionWrapper } from "../../components/ui/SectionWrapper";
import { homeContent } from "../../data/home";
import { promotions } from "../../data/promotions";
import Link from "next/link";

export function PromotionSection() {
    const content = homeContent.promotions;
    const featuredPromotion = promotions.find(
        (promotion) => promotion.featured,
    );
    const otherPromotions = promotions
        .filter((promotion) => promotion.id !== featuredPromotion?.id)
        .slice(0, 2);

    return (
        <SectionWrapper
            className="promotion-section"
            id="promotions"
            tone="surface"
        >
            <div className="section-heading-row">
                <SectionHeading
                    align="left"
                    description={content.description}
                    eyebrow={content.eyebrow}
                    title={content.title}
                />
                <Link
                    className="button button--outline button--margin"
                    href="/promotions"
                >
                    Tất cả chương trình
                </Link>
            </div>
            {featuredPromotion ? (
                <div className="promotion-layout">
                    <PromotionCard featured promotion={featuredPromotion} />
                    <div className="promotion-layout__side">
                        {otherPromotions.length > 0 ? (
                            otherPromotions.map((promotion) => (
                                <PromotionCard
                                    key={promotion.id}
                                    promotion={promotion}
                                />
                            ))
                        ) : (
                            <EmptyState
                                title="Chưa có hoạt động"
                                description="Các chương trình mới sẽ được cập nhật tại đây."
                            />
                        )}
                    </div>
                </div>
            ) : (
                <EmptyState
                    title="Chưa có chương trình"
                    description="Thông tin ưu đãi sẽ được cập nhật khi có thông tin chính thức."
                />
            )}
        </SectionWrapper>
    );
}
