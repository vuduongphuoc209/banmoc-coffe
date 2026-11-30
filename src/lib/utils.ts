export function formatPrice(price: number | null): string {
    if (price === null || !Number.isFinite(price)) {
        return "Giá đang cập nhật";
    }

    return new Intl.NumberFormat("vi-VN", {
        style: "currency",
        currency: "VND",
    }).format(price);
}
