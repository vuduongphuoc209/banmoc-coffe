import type { Product } from "@/types/product";

export const products: Product[] = [
    {
        id: "sample-01",
        slug: "bac-xiu",
        name: "Bạc xỉu",
        description: "Tên món và mô tả chính thức sẽ được cập nhật.",
        price: 40000,
        image: "/images/products/bacxiu.png",
        imageAlt: "Bạc xỉu tại Bản Mộc Coffee",
        category: "coffee",
        badge: "SIGNATURE",
        // danh sach noi bat
        featured: true,
        // duoc phu vu hay khong
        available: true,
        // du lieu mau
        sample: false,
    },
    {
        id: "sample-02",
        slug: "ca-phe-mau-02",
        name: "Latte",
        description: "Tên món và mô tả chính thức sẽ được cập nhật.",
        price: 50000,
        image: "/images/products/latte.png",
        imageAlt: "Latte tại Bản Mộc Coffee",
        category: "coffee",
        badge: "BEST SELLER",
        // danh sach noi bat
        featured: true,
        // duoc phu vu hay khong
        available: true,
        // du lieu mau
        sample: false,
    },
    {
        id: "sample-03",
        slug: "tra-mau-01",
        name: "Trà sữa bản mộc",
        description: "Tên món và mô tả chính thức sẽ được cập nhật.",
        price: 50000,
        image: "/images/products/trasuachantrau.png",
        imageAlt: "Trà sữa trân châu tại Bản Mộc Coffee",
        category: "tea",
        badge: "BEST SELLER",
        // danh sach noi bat
        featured: true,
        // duoc phu vu hay khong
        available: true,
        // du lieu mau
        sample: false,
    },
    {
        id: "sample-04",
        slug: "thuc-uong-mau-04",
        name: "Thức uống mẫu 04",
        description: "Tên món và mô tả chính thức sẽ được cập nhật.",
        price: null,
        image: null,
        category: "other",
        badge: null,
        // danh sach noi bat
        featured: false,
        // duoc phu vu hay khong
        available: true,
        // du lieu mau
        sample: false,
    },
    {
        id: "sample-05",
        slug: "tra-mau-02",
        name: "Trà mẫu 02",
        description: "Tên món và mô tả chính thức sẽ được cập nhật.",
        price: null,
        image: null,
        category: "tea",
        badge: null,
        // danh sach noi bat
        featured: false,
        // duoc phu vu hay khong
        available: true,
        // du lieu mau
        sample: false,
    },
    {
        id: "sample-06",
        slug: "nuoc-ep-mau-01",
        name: "Nước ép dưa hấu",
        description: "Tên món và mô tả chính thức sẽ được cập nhật.",
        price: 45000,
        image: "/images/products/nuocepduahau.png",
        imageAlt: "Nước ép dưa hấu tại Bản Mộc Coffee",
        category: "juice",
        badge: "HOT",
        // danh sach noi bat
        featured: true,
        // duoc phu vu hay khong
        available: true,
        // du lieu mau
        sample: false,
    },
];
