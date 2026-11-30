"use client";

import { useState } from "react";
import { MenuList } from "@/components/menu/MenuList";
import type { ProductCategory } from "@/types/category";
import type { Product } from "@/types/product";
import { pageContent } from "@/data/pages";

export function MenuFilter({
  items,
  categories,
}: {
  items: Product[];
  categories: ProductCategory[];
}) {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLocaleLowerCase("vi");
  const filteredItems = items
    .filter(
      (item) =>
        selectedCategory === "all" || item.category === selectedCategory,
    )
    .filter(
      (item) =>
        !normalizedQuery ||
        item.name.toLocaleLowerCase("vi").includes(normalizedQuery) ||
        item.description.toLocaleLowerCase("vi").includes(normalizedQuery),
    );

  return (
    <div className="menu-browser">
      <label className="menu-search">
        <span className="sr-only">Tìm món trong thực đơn</span>
        <span aria-hidden="true" className="menu-search__icon">
          ⌕
        </span>
        <input
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Tìm một món bạn thích..."
          type="search"
          value={query}
        />
      </label>
      <div aria-label="Lọc thực đơn" className="menu-filter" role="group">
        {categories.map((category) => (
          <button
            aria-pressed={selectedCategory === category.id}
            className={selectedCategory === category.id ? "is-selected" : ""}
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            type="button"
          >
            {category.label}
          </button>
        ))}
      </div>
      <p className="sample-notice">{pageContent.menu.sampleNotice}</p>
      <MenuList items={filteredItems} />
    </div>
  );
}
