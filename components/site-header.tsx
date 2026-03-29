import Link from 'next/link';

const navItems = [
  { href: '#capabilities', label: 'Capabilities' },
  { href: '#architecture', label: 'Architecture' },
  { href: '#security', label: 'Security' },
  { href: '#roadmap', label: 'Roadmap' },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand">
          <span className="brand-mark">M</span>
          <div>
            <strong>Monerium Bridge Portal</strong>
            <span>Java + Node orchestration</span>
          </div>
        </Link>

        <nav className="desktop-nav" aria-label="Primary">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
          <Link href="/privacy-policy">Privacy</Link>
          <Link href="/terms-of-service">Terms</Link>
        </nav>
      </div>
    </header>
  );
}
