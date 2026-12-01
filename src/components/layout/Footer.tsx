import Link from "next/link";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { navigationLinks } from "@/data/navigation";
import { location } from "@/data/location";
import { site } from "@/data/site";

export function Footer() {
    const socialLinks = site.socialLinks.filter((social) => social.href);

    return (
        <footer className="site-footer">
            <div className="container site-footer__grid">
                <div>
                    <BrandLogo inverse />
                    <p className="site-footer__tagline">{site.description}</p>
                    <div className="site-footer__socials">
                        {socialLinks.map((social) => (
                            <a
                                href={social.href ?? undefined}
                                key={social.label}
                                rel="noreferrer"
                                target="_blank"
                            >
                                {social.label}
                            </a>
                        ))}
                        {socialLinks.length === 0 && (
                            <span>Mạng xã hội sẽ được cập nhật</span>
                        )}
                    </div>
                </div>
                <div>
                    <h2 className="site-footer__heading">Khám phá</h2>
                    <nav
                        aria-label="Điều hướng chân trang"
                        className="site-footer__links"
                    >
                        {navigationLinks.map((item) => (
                            <Link href={item.href} key={item.href}>
                                {item.label}
                            </Link>
                        ))}
                    </nav>
                </div>
                <div>
                    <h2 className="site-footer__heading">Ghé thăm</h2>
                    <p>{location.address ?? "Địa chỉ sẽ được cập nhật"}</p>
                    <p>
                        {location.openingHours ?? "Giờ mở cửa sẽ được cập nhật"}
                    </p>
                    {location.phone ? (
                        <a href={`tel:${location.phone}`}>{location.phone}</a>
                    ) : (
                        <p>Số điện thoại sẽ được cập nhật</p>
                    )}
                </div>
            </div>
            <div className="container site-footer__bottom">
                <p>© {site.name}. All rights reserved.</p>
                <span>Những khoảnh khắc giản dị, được nâng niu.</span>
            </div>
        </footer>
    );
}
