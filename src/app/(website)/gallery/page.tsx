import type { Metadata } from "next";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { galleryItems } from "@/data/gallery";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { pageContent } from "@/data/pages";

export const metadata: Metadata = {
  title: "Thư viện ảnh",
  description: pageContent.gallery.description,
};

export default function GalleryPage() {
  const content = pageContent.gallery;

  return (
    <Container className="page-section">
      <SectionHeading
        as="h1"
        eyebrow={content.eyebrow}
        title={content.title}
        description={content.description}
      />
      <GalleryGrid items={galleryItems} />
    </Container>
  );
}
