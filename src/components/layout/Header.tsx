import Link from "next/link";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { DesktopNavigation } from "@/components/layout/DesktopNavigation";
import { MobileNavigation } from "@/components/layout/MobileNavigation";

export function Header() {
    return (
        <header className="site-header">
            <div className="container site-header__inner">
                <BrandLogo />
                <DesktopNavigation />
                <Link className="button button--header" href="/contact">
                    Ghé thăm Bản Mộc
                </Link>
                <MobileNavigation />
            </div>
        </header>
    );
}
