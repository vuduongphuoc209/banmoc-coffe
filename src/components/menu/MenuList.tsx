import { ProductCard } from "@/components/menu/ProductCard";
import type { Product } from "@/types/product";
import { EmptyState } from "@/components/ui/EmptyState";

export function MenuList({ items }: { items: Product[] }) {
    if (items.length === 0) {
        return (
            <EmptyState
                title="Chưa tìm thấy món phù hợp"
                description="Thử đổi từ khóa hoặc chọn một danh mục khác nhé."
            />
        );
    }

    return (
        <div className="product-grid">
            {items.map((product) => (
                <ProductCard key={product.id} product={product} />
            ))}
        </div>
    );
}
