import Image from "next/image";
import { site } from "../../data/site";
import { ImagePlaceholder } from "../../components/ui/ImagePlaceholder";

export function BrandIntro() {
    const { introduction } = site;

    return (
        <div className="brand-intro">
            <div className="brand-intro__media">
                {introduction.image ? (
                    <Image
                        alt={introduction.imageAlt}
                        fill
                        sizes="(max-width: 760px) 100vw, 45vw"
                        src={introduction.image}
                    />
                ) : (
                    <ImagePlaceholder
                        className="brand-intro__placeholder"
                        decorative
                        label={introduction.imagePlaceholder}
                    />
                )}
                <span className="brand-intro__stamp">
                    BẢN MỘC
                    <br />
                    COFFEE
                </span>
            </div>
            <div className="brand-intro__copy">
                <p className="eyebrow">{introduction.eyebrow}</p>
                <h2>{introduction.title}</h2>
                <p>{introduction.description}</p>
                <span aria-hidden="true" className="brand-intro__signature">
                    slow down, stay awhile
                </span>
            </div>
        </div>
    );
}
