import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy Policy for the Monerium Bridge Portal.',
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <SiteHeader />
      <main className="legal-page">
        <div className="container legal-container">
          <span className="eyebrow">Legal</span>
          <h1>Privacy Policy</h1>
          <p className="legal-note">Last updated: March 29, 2026</p>

          <div className="legal-content card">
            <h2>1. Overview</h2>
            <p>
              This Privacy Policy explains how the Monerium Bridge Portal (the “Service”)
              may collect, use, and protect personal data when visitors access this website
              or interact with future contact and onboarding forms.
            </p>

            <h2>2. Data we may collect</h2>
            <p>
              Depending on how the Service evolves, we may collect contact information,
              wallet addresses, transaction-related metadata, technical usage information,
              and communications sent through support or onboarding channels.
            </p>

            <h2>3. Purpose of processing</h2>
            <p>
              Data may be processed to operate the website, respond to requests, protect the
              platform, improve the Service, comply with legal obligations, and prepare or
              deliver future product functionality.
            </p>

            <h2>4. Legal basis</h2>
            <p>
              Where applicable, processing may rely on consent, legitimate interests,
              contractual necessity, or compliance with legal obligations.
            </p>

            <h2>5. Sharing of data</h2>
            <p>
              We may share data with infrastructure providers, analytics providers, legal or
              regulatory advisors, and service providers that support operation of the
              website or future product features, subject to appropriate safeguards.
            </p>

            <h2>6. Retention</h2>
            <p>
              Personal data will be retained only for as long as reasonably necessary for the
              purposes described in this policy, including legal, regulatory, tax, security,
              and operational requirements.
            </p>

            <h2>7. Security</h2>
            <p>
              We take reasonable administrative, technical, and organizational measures to
              protect information against unauthorized access, misuse, loss, or disclosure.
              However, no method of transmission or storage is fully secure.
            </p>

            <h2>8. International transfers</h2>
            <p>
              If data is processed outside the country of the visitor, we will seek to use
              appropriate safeguards consistent with applicable law.
            </p>

            <h2>9. Your rights</h2>
            <p>
              Depending on your jurisdiction, you may have rights related to access,
              correction, deletion, restriction, objection, portability, and withdrawal of
              consent.
            </p>

            <h2>10. Cookies and analytics</h2>
            <p>
              The public SPA may later use cookies or similar technologies for analytics,
              security, performance, and product improvement. A dedicated cookie notice can
              be added when needed.
            </p>

            <h2>11. Children</h2>
            <p>
              The Service is not intended for children, and we do not knowingly collect
              personal data from minors without appropriate legal basis.
            </p>

            <h2>12. Changes to this policy</h2>
            <p>
              We may update this Privacy Policy from time to time. The updated version will
              be posted on this page with a revised effective date.
            </p>

            <h2>13. Contact</h2>
            <p>
              Replace this section with your operational contact email or legal contact
              address before going live.
            </p>
          </div>

          <Link href="/terms-of-service" className="text-link">
            Read the Terms of Service
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
