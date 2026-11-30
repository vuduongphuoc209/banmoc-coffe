import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BrandIntro } from "@/components/home/BrandIntro";
import { ValuesSection } from "@/components/home/ValuesSection";
import { pageContent } from "@/data/pages";

export const metadata: Metadata = {
  title: "Về chúng tôi",
  description: pageContent.about.description,
};

export default function AboutPage() {
  const content = pageContent.about;

  return (
    <Container className="page-section">
      <SectionHeading
        as="h1"
        eyebrow={content.eyebrow}
        title={content.title}
        description={content.description}
      />
      <BrandIntro />
      <ValuesSection />
    </Container>
  );
}
