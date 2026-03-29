import Link from 'next/link';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <p className="footer-title">Monerium Bridge Portal</p>
          <p className="footer-copy">
            A public-facing landing page for a reusable integration that can evolve
            into a full product and admin panel.
          </p>
        </div>

        <div className="footer-links">
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/terms-of-service">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
