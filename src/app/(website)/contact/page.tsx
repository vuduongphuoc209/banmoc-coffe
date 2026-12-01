import type { Metadata } from "next";
import Link from "next/link";
import { SocialLinks } from "@/components/layout/SocialLinks";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { location } from "@/data/location";
import { site } from "@/data/site";
import { pageContent } from "@/data/pages";

export const metadata: Metadata = {
  title: "Liên hệ",
  description: pageContent.contact.description,
};

export default function ContactPage() {
  const content = pageContent.contact;

  return (
    <Container className="page-section">
      <SectionHeading
        as="h1"
        eyebrow={content.eyebrow}
        title={content.title}
        description={content.description}
      />
      <div className="contact-card">
        <div>
          <p className="eyebrow">{content.address}</p>
          <p>{location.address ?? content.unavailable}</p>
        </div>
        <div>
          <p className="eyebrow">{content.phone}</p>
          {location.phone ? (
            <a href={`tel:${location.phone}`}>{location.phone}</a>
          ) : (
            <p>{content.unavailable}</p>
          )}
        </div>
        <div>
          <p className="eyebrow">{content.openingHours}</p>
          <p>{location.openingHours ?? content.unavailable}</p>
        </div>
        <div>
          <p className="eyebrow">{content.social}</p>
          <SocialLinks
            className="contact-socials"
            socialLinks={site.socialLinks}
          />
        </div>
        {location.mapUrl && (
          <Link
            className="button button--primary"
            href={location.mapUrl}
            target="_blank"
            rel="noreferrer"
          >
            Chỉ đường <span aria-hidden="true">↗</span>
          </Link>
        )}
      </div>
    </Container>
  );
}
