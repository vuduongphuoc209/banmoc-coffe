import { BrandIntro } from "../../components/home/BrandIntro";
import { ValuesSection } from "../../components/home/ValuesSection";
import { SectionWrapper } from "../../components/ui/SectionWrapper";

export function IntroductionSection() {
    return (
        <SectionWrapper className="intro-section" id="about-preview">
            <BrandIntro />
            <ValuesSection />
        </SectionWrapper>
    );
}
