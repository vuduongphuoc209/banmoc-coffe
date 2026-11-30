# BẢN MỘC COFFEE

Website cửa hàng cà phê, xây dựng trên cấu hình Next.js App Router, React và
TypeScript hiện có.

## Chạy dự án

```bash
npm install
npm run dev
```

Mở [http://localhost:3006](http://localhost:3006). Chạy `npm run lint` để kiểm
tra ESLint và `npm run build` để tạo bản production.

## Cấu trúc nội dung

- `src/app/(website)/`: trang chủ và các route nội dung dùng chung header/footer.
- `src/components/`: component bố cục, trang chủ, thực đơn, ưu đãi, gallery và UI.
- `src/data/`: nội dung thương hiệu, điều hướng, sản phẩm, danh mục, ưu đãi,
  sự kiện, gallery và địa điểm.
- `src/types/`: kiểu dữ liệu dùng chung.
- `src/styles/`: design tokens và hiệu ứng CSS.
- `public/images/`: vị trí dành cho logo, ảnh hero, sản phẩm, không gian,
  ưu đãi, giới thiệu và cửa hàng.

## Thay nội dung mẫu

- Logo: đặt file chính thức trong `public/images/brand/`, sau đó cấu hình
  `logoPath` trong `src/data/site.ts`. Khi chưa có logo, website hiển thị
  wordmark chữ tạm thời.
- Ảnh: thêm ảnh đã được duyệt vào `public/images/` rồi cập nhật đường dẫn trong
  `src/data/site.ts`, `src/data/products.ts`, `src/data/gallery.ts`,
  `src/data/promotions.ts` hoặc `src/data/location.ts`. Giá trị ảnh `null` sẽ
  hiển thị placeholder.
- Thực đơn: `src/data/products.ts` hiện chỉ có tên, giá và mô tả mẫu; các giá
  trị chưa xác nhận để trống và được đánh dấu là dữ liệu mẫu.
- Địa chỉ, giờ mở cửa, số điện thoại và bản đồ: cấu hình tại
  `src/data/location.ts`. Liên kết mạng xã hội nằm trong `src/data/site.ts`.
- Ưu đãi: cập nhật trạng thái, điều kiện và ngày kết thúc trong
  `src/data/promotions.ts`; nội dung mẫu hiện không được trình bày như ưu đãi
  đang hoạt động.

Đặt `NEXT_PUBLIC_SITE_URL` trong `.env.local` khi triển khai để metadata và
sitemap dùng đúng tên miền. Font Google được đóng gói bằng `next/font`. Ảnh
đang có trong dự án chưa được gán cho sản phẩm/cửa hàng; các vị trí này dùng
placeholder cho đến khi ảnh chính thức được xác nhận.
