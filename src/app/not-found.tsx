import Link from "next/link";

export default function NotFound() {
  return (
    <main className="message-page">
      <p className="eyebrow">404 · KHÔNG TÌM THẤY</p>
      <h1>Hình như bạn đã rẽ nhầm lối.</h1>
      <Link className="button button--primary" href="/">
        Về trang chủ
      </Link>
    </main>
  );
}
