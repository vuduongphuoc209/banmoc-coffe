import Link from "next/link";
import { MenuList } from "../../components/menu/MenuList";
import { SectionHeading } from "../../components/ui/SectionHeading";
import { SectionWrapper } from "../../components/ui/SectionWrapper";
import { homeContent } from "../../data/home";
import { products } from "../../data/products";
import { EyeOutlined } from "@ant-design/icons/es/icons/index";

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
                    Sẩn phẩm hiện thị là thực tế , thông tin có thể truy cập
                    ngay tại cửa hàng. <br />
                    Bạn hãy ghé thăm để trải nghiệm những món ăn tuyệt vời này.
                </p>
                <Link className="text-link" href="/menu">
                    Xem toàn bộ thực đơn{" "}
                    <span aria-hidden="true">
                        <EyeOutlined />
                    </span>
                </Link>
            </div>
        </SectionWrapper>
    );
}
