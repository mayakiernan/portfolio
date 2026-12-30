"use client";

import { Permanent_Marker } from "next/font/google";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItems } from "@/lib/navigation";

const marker = Permanent_Marker({ subsets: ["latin"], weight: "400" });

export default function SiteHeader() {
  const path = usePathname();
  return (
    <header className="mast">
      <Link className={marker.className} href="/" aria-label="Maya Kiernan home">MK</Link>
      <nav aria-label="Main">
        {navItems.map(({href,label}) => (
          <Link key={href} href={href} aria-current={path === href ? "page" : undefined}>
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
