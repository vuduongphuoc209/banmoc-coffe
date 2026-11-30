"use client";

import { useEffect } from "react";

export default function ErrorPage({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="message-page">
      <p className="eyebrow">Đã xảy ra lỗi</p>
      <h1>Trang này chưa thể tải được.</h1>
      <button className="button button--primary" onClick={() => retry()} type="button">
        Thử lại
      </button>
    </main>
  );
}
