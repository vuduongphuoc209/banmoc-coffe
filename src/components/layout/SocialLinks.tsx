"use client";

import {
    FacebookFilled,
    InstagramFilled,
    TikTokFilled,
} from "@ant-design/icons";

function getSocialIcon(label: string) {
    switch (label) {
        case "Facebook":
            return <FacebookFilled />;
        case "Instagram":
            return <InstagramFilled />;
        case "TikTok":
            return <TikTokFilled />;
        default:
            return null;
    }
}

export function SocialLinks({
    socialLinks,
    className,
}: {
    socialLinks: { label: string; href: string | null }[];
    className: string;
}) {
    return (
        <div className={`social-links ${className}`}>
            {socialLinks.map((social) => {
                const icon = getSocialIcon(social.label);

                if (!icon) return null;

                return social.href ? (
                    <a
                        aria-label={social.label}
                        className="social-link"
                        href={social.href}
                        key={social.label}
                        rel="noreferrer"
                        target="_blank"
                    >
                        {icon}
                    </a>
                ) : (
                    <span
                        aria-label={`${social.label} (sắp cập nhật)`}
                        className="social-link"
                        key={social.label}
                        role="img"
                        title={`${social.label} (sắp cập nhật)`}
                    >
                        {icon}
                    </span>
                );
            })}
        </div>
    );
}
