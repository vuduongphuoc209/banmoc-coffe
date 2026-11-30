export function EmptyState({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="empty-state" role="status">
      <span aria-hidden="true" className="empty-state__ornament">
        ✳
      </span>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}
