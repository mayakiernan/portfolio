"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItems } from "@/lib/navigation";
import { projects } from "@/lib/projects";

export default function SiteHeader() {
  const path = usePathname();
  return (
    <header className="mast">
      <Link href="/" aria-label="Maya Kiernan home">MAYA<br/>KIERNAN</Link>
      <nav aria-label="Main">
        {navItems.map(({href,label}) => (
          <Link key={href} href={href} aria-current={path === href ? "page" : undefined}>
            {label}{href === "/work" && <sup>{projects.length}</sup>}
          </Link>
        ))}
      </nav>
    </header>
  );
}
