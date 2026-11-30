import { MenuList } from "@/components/menu/MenuList";
import type { Product } from "@/types/product";

export function MenuCategory({
  title,
  items,
}: {
  title: string;
  items: Product[];
}) {
  return (
    <section className="menu-category">
      <h2>{title}</h2>
      <MenuList items={items} />
    </section>
  );
}
