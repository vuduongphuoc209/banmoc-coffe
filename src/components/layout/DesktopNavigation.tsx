import Link from "next/link";
import { navigationLinks } from "@/data/navigation";

export function DesktopNavigation() {
  return (
    <nav aria-label="Điều hướng chính" className="desktop-navigation">
      {navigationLinks.map((item) => (
        <Link href={item.href} key={item.href}>
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
