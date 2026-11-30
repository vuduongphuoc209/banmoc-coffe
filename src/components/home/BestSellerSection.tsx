import Link from "next/link";
import { MenuList } from "../../components/menu/MenuList";
import { SectionHeading } from "../../components/ui/SectionHeading";
import { SectionWrapper } from "../../components/ui/SectionWrapper";
import { homeContent } from "../../data/home";
import { products } from "../../data/products";

export function BestSellerSection() {
    const featuredProducts = products
        .filter((product) => product.featured)
        .slice(0, 4);
    const content = homeContent.bestSellers;

    return (
        <SectionWrapper
            className="best-sellers"
            id="best-sellers"
            tone="surface"
        >
            <div className="section-heading-row">
                <SectionHeading
                    align="left"
                    as="h2"
                    description={content.description}
                    eyebrow={content.eyebrow}
                    title={content.title}
                />
                <span className="section-heading-row__note">
                    {content.note}
                </span>
            </div>
            <MenuList items={featuredProducts} />
            <div className="section__footer">
                <p className="sample-notice">
                    Sản phẩm và giá đều là mẫu, chưa phải thông tin kinh doanh
                    thực tế.
                </p>
                <Link className="text-link" href="/menu">
                    Xem toàn bộ thực đơn <span aria-hidden="true">↗</span>
                </Link>
            </div>
        </SectionWrapper>
    );
}
