import Image from "next/image";
import Link from "next/link";
import { location } from "../../data/location";
import { ImagePlaceholder } from "../../components/ui/ImagePlaceholder";
import { SectionWrapper } from "../../components/ui/SectionWrapper";
import { homeContent } from "../../data/home";
import { EyeOutlined } from "@ant-design/icons/es/icons/index";

export function VisitUsSection() {
    const content = homeContent.visit;

    return (
        <SectionWrapper className="visit-section" id="visit-us" tone="dark">
            <div className="visit-section__grid">
                <div className="visit-section__visual">
                    {location.image ? (
                        <Image
                            alt={`Không gian ${location.name}`}
                            fill
                            sizes="(max-width: 760px) 100vw, 50vw"
                            src={location.image}
                        />
                    ) : (
                        <ImagePlaceholder
                            className="visit-section__placeholder"
                            decorative
                            label="Ảnh cửa hàng sẽ được cập nhật"
                        />
                    )}
                </div>
                <div className="visit-section__content">
                    <p className="eyebrow eyebrow--light">{content.eyebrow}</p>
                    <h2>{content.title}</h2>
                    <p className="visit-section__lead">{content.description}</p>
                    <dl className="location-details">
                        <div>
                            <dt>Địa chỉ</dt>
                            <dd>{location.address ?? "Đang cập nhật"}</dd>
                        </div>
                        <div>
                            <dt>Giờ mở cửa</dt>
                            <dd>{location.openingHours ?? "Đang cập nhật"}</dd>
                        </div>
                        <div>
                            <dt>Điện thoại</dt>
                            <dd>
                                {location.phone ? (
                                    <a href={`tel:${location.phone}`}>
                                        {location.phone}
                                    </a>
                                ) : (
                                    "Đang cập nhật"
                                )}
                            </dd>
                        </div>
                    </dl>
                    {location.mapUrl ? (
                        <a
                            className="button button--light"
                            href={location.mapUrl}
                            rel="noreferrer"
                            target="_blank"
                        >
                            Chỉ đường <span aria-hidden="true">↗</span>
                        </a>
                    ) : (
                        <Link className="button button--light" href="/contact">
                            Thông tin ghé thăm{" "}
                            <span aria-hidden="true">
                                <EyeOutlined />
                            </span>
                        </Link>
                    )}
                </div>
            </div>
        </SectionWrapper>
    );
}
