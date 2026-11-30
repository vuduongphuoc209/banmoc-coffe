import { site } from "@/data/site";

export function AnnouncementBar() {
  if (!site.announcement.visible) return null;

  return (
    <div className="announcement-bar" role="note">
      <p>{site.announcement.text}</p>
    </div>
  );
}
