import Link from "next/link";

export default function Nav() {
  return (
    <header className="site-nav">
      <div className="site-nav-inner">
        <Link href="/" className="brand">
          <span className="mark" />
          Ruel&rsquo;s Org
        </Link>
        <nav className="nav-links">
          <Link href="/product">Product &amp; API use</Link>
          <Link href="/demo">Live demo</Link>
          <Link href="/about">About</Link>
          <Link href="/privacy">Privacy</Link>
        </nav>
        <Link href="/demo" className="btn btn-primary">
          View demo
        </Link>
      </div>
    </header>
  );
}
