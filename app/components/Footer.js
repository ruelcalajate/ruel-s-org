import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <span className="muted">© {new Date().getFullYear()} Ruel&rsquo;s Org. Built by Ruel Calajate.</span>
        <div className="footer-links">
          <Link href="/product">Product</Link>
          <Link href="/demo">Demo</Link>
          <Link href="/about">About &amp; contact</Link>
          <Link href="/privacy">Privacy policy</Link>
          <Link href="/terms">Terms</Link>
        </div>
      </div>
    </footer>
  );
}
