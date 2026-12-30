import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="editorial-shell">
      <div className="editorial-footer">
        <Link href="/">Maya Kiernan</Link>
        <a href="mailto:hello@mayakiernan.com">Email <span aria-hidden="true">↗</span></a>
      </div>
    </footer>
  );
}
