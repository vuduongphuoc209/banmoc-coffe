import Link from "next/link";
import { GalleryGrid } from "../../components/gallery/GalleryGrid";
import { SectionHeading } from "../../components/ui/SectionHeading";
import { SectionWrapper } from "../../components/ui/SectionWrapper";
import { galleryItems } from "../../data/gallery";
import { homeContent } from "../../data/home";
import { EyeOutlined } from "@ant-design/icons/es/icons/index";

export function OurSpaceSection() {
    const content = homeContent.ourSpace;

    return (
        <SectionWrapper className="our-space" id="our-space">
            <div className="section-heading-row">
                <SectionHeading
                    align="left"
                    description={content.description}
                    eyebrow={content.eyebrow}
                    title={content.title}
                />
                <span className="editorial-aside">{content.aside}</span>
            </div>
            <GalleryGrid items={galleryItems.slice(0, 5)} />
            <div className="section__footer section__footer--right">
                <Link className="text-link" href="/gallery">
                    Khám phá không gian{" "}
                    <span aria-hidden="true">
                        <EyeOutlined />
                    </span>
                </Link>
            </div>
        </SectionWrapper>
    );
}
