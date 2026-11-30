type ImagePlaceholderProps = {
    label?: string;
    className?: string;
    decorative?: boolean;
    imgSrc?: string;
};

export function ImagePlaceholder({
    label = "Ảnh sẽ được cập nhật",
    className = "",
    decorative = false,
}: ImagePlaceholderProps) {
    return (
        <div
            aria-label={decorative ? undefined : label}
            aria-hidden={decorative || undefined}
            className={`image-placeholder ${className}`.trim()}
            role={decorative ? undefined : "img"}
        >
            <span className="image-placeholder__index">BẢN MỘC · 01</span>
            <span className="image-placeholder__label">{label}</span>
        </div>
    );
}
