export function LoadingState({ label = "Đang tải nội dung..." }: { label?: string }) {
  return (
    <div aria-live="polite" className="loading-state" role="status">
      <span aria-hidden="true" className="loading-state__mark" />
      <p>{label}</p>
    </div>
  );
}
