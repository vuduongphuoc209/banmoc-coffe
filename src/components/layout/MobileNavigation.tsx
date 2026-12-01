"use client";

import Link from "next/link";
import { createPortal } from "react-dom";
import { useEffect, useId, useRef, useState } from "react";
import { BrandLogo } from "../../components/layout/BrandLogo";
import { navigationLinks } from "../../data/navigation";

export function MobileNavigation() {
    const [isOpen, setIsOpen] = useState(false);
    const [isRendered, setIsRendered] = useState(false);
    const panelId = useId();
    const panelRef = useRef<HTMLElement>(null);
    const toggleRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        if (isOpen || !isRendered) return;

        const timer = window.setTimeout(() => setIsRendered(false), 250);
        return () => window.clearTimeout(timer);
    }, [isOpen, isRendered]);

    const openMenu = () => {
        setIsRendered(true);
        setIsOpen(true);
    };

    const closeMenu = () => {
        setIsOpen(false);
        toggleRef.current?.focus();
    };

    useEffect(() => {
        if (!isOpen) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        panelRef.current?.querySelector<HTMLElement>("a")?.focus();

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setIsOpen(false);
                toggleRef.current?.focus();
                return;
            }

            if (event.key === "Tab") {
                const focusable =
                    panelRef.current?.querySelectorAll<HTMLElement>(
                        "a[href], button:not([disabled])",
                    );
                if (!focusable?.length) return;

                const first = focusable[0];
                const last = focusable[focusable.length - 1];
                if (event.shiftKey && document.activeElement === first) {
                    event.preventDefault();
                    last.focus();
                } else if (!event.shiftKey && document.activeElement === last) {
                    event.preventDefault();
                    first.focus();
                }
            }
        };

        document.addEventListener("keydown", handleKeyDown);
        return () => {
            document.body.style.overflow = previousOverflow;
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [isOpen]);

    const drawer = isRendered ? (
        <div
            className={`mobile-navigation__overlay${isOpen ? "" : " is-closing"}`}
            onClick={closeMenu}
        >
            <aside
                aria-label="Điều hướng di động"
                aria-modal="true"
                aria-hidden={!isOpen}
                className="mobile-navigation__drawer"
                inert={!isOpen}
                id={panelId}
                onClick={(event) => event.stopPropagation()}
                ref={panelRef}
                role="dialog"
            >
                <div className="mobile-navigation__top">
                    <BrandLogo />
                    <button
                        aria-label="Đóng điều hướng"
                        className="mobile-navigation__close"
                        onClick={closeMenu}
                        type="button"
                    >
                        ×
                    </button>
                </div>
                <nav aria-label="Điều hướng chính">
                    {navigationLinks.map((item, index) => (
                        <Link
                            href={item.href}
                            key={item.href}
                            onClick={closeMenu}
                        >
                            <span>*</span>
                            {item.label}
                        </Link>
                    ))}
                </nav>
                <Link
                    className="button button--primary mobile-navigation__visit"
                    href="/contact"
                    onClick={closeMenu}
                >
                    Ghé thăm Bản Mộc
                </Link>
            </aside>
        </div>
    ) : null;

    return (
        <div className="mobile-navigation">
            <button
                aria-controls={panelId}
                aria-expanded={isOpen}
                aria-label={isOpen ? "Đóng điều hướng" : "Mở điều hướng"}
                className="mobile-navigation__toggle"
                onClick={() => (isOpen ? closeMenu() : openMenu())}
                ref={toggleRef}
                type="button"
            >
                <span />
                <span />
            </button>
            {drawer &&
                typeof document !== "undefined" &&
                createPortal(drawer, document.body)}
        </div>
    );
}
