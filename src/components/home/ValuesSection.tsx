import { site } from "../../data/site";

export function ValuesSection() {
    return (
        <div
            aria-label="Giá trị của Bản Mộc"
            className="values-grid"
            role="group"
        >
            {site.introduction.values.map((value) => (
                <article className="value-item" key={value.number}>
                    <span className="value-item__number">{value.number}</span>
                    <h3>{value.title}</h3>
                    <p>{value.description}</p>
                </article>
            ))}
        </div>
    );
}
