import Link from "next/link";
import { navItems } from "@/lib/navigation";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <nav aria-label="Footer">
        {navItems.map(({href,label}) => <Link key={href} href={href}>{label}</Link>)}
      </nav>
      <div>
        <a href="#top">
          Back to top
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="none">
            <path d="M10 19V2M3 9l7-7 7 7" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </a>
        <Link href="/">Maya Kiernan ©</Link>
      </div>
    </footer>
  );
}
