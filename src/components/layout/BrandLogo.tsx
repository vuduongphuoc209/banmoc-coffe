import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";

export function BrandLogo({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link
      aria-label={`${site.name} — Trang chủ`}
      className={`brand-logo${inverse ? " brand-logo--inverse" : ""}`}
      href="/"
    >
      {site.logoPath ? (
        <Image
          alt={site.name}
          className="brand-logo__image"
          height={64}
          src={site.logoPath}
          width={220}
        />
      ) : (
        <span className="brand-logo__placeholder">
          <span>{site.name}</span>
          <small>COFFEE · SLOW MOMENTS</small>
        </span>
      )}
    </Link>
  );
}
