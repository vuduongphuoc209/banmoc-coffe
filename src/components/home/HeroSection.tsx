import Image from "next/image";
import { site } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { homeContent } from "@/data/home";

export function HeroSection() {
    const { hero } = site;

    return (
        <section aria-labelledby="hero-title" className="hero">
            <Container className="hero__grid">
                <div className="hero__copy">
                    <p className="eyebrow">{hero.eyebrow}</p>
                    <h1 id="hero-title">{hero.title}</h1>
                    <p className="hero__description">{hero.description}</p>
                    <p className="hero__aside">{homeContent.hero.aside}</p>
                    <div className="hero__actions">
                        <Button href="/menu">Khám phá thực đơn </Button>
                        <Button href="/contact" variant="outline">
                            Ghé thăm Bản Mộc
                        </Button>
                    </div>
                </div>
                <div className="hero__visual">
                    <div className="hero__frame">
                        {hero.image ? (
                            <Image
                                alt={hero.imageAlt}
                                className="hero__image"
                                fill
                                priority
                                sizes="(max-width: 760px) 100vw, 58vw"
                                src={hero.image}
                            />
                        ) : (
                            <ImagePlaceholder
                                className="hero__placeholder"
                                decorative
                                label={hero.imagePlaceholder}
                            />
                        )}
                    </div>
                    <span className="hero__image-note">{hero.note}</span>
                    <span aria-hidden="true" className="hero__index">
                        01 <i /> 03
                    </span>
                </div>
            </Container>
        </section>
    );
}
