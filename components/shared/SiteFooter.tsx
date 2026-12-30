import Link from "next/link";
import { navItems } from "@/lib/navigation";

export default function SiteFooter() {
  return (
    <footer className="clouds">
      <nav aria-label="Footer">
        {navItems.map(({href,label}) => <Link key={href} href={href}>{label}</Link>)}
      </nav>
      <Link href="/">© Maya Kiernan</Link>
    </footer>
  );
}
