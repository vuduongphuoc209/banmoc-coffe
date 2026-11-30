import { LoadingState } from "@/components/ui/LoadingState";

export default function Loading() {
  return (
    <main className="message-page">
      <LoadingState label="Đang chuẩn bị một chút bình yên..." />
    </main>
  );
}
