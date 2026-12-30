"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItems } from "@/lib/navigation";

export default function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="editorial-header">
      <div className="editorial-shell editorial-header-inner">
        <Link href="/" aria-label="Maya Kiernan, home" className="editorial-brand">
          MK<span aria-hidden="true">.</span>
        </Link>
        <nav aria-label="Main navigation">
          {navItems.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              data-active={pathname === href || (href === "/work" && pathname === "/onk")}
            >
              {label}
            </Link>
          ))}
          <a href="mailto:hello@mayakiernan.com">Contact <span aria-hidden="true">↗</span></a>
        </nav>
      </div>
    </header>
  );
}
