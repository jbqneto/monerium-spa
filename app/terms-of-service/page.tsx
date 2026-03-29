import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Terms of Service for the Monerium Bridge Portal.',
};

export default function TermsPage() {
  return (
    <>
      <SiteHeader />
      <main className="legal-page">
        <div className="container legal-container">
          <span className="eyebrow">Legal</span>
          <h1>Terms of Service</h1>
          <p className="legal-note">Last updated: March 29, 2026</p>

          <div className="legal-content card">
            <h2>1. Acceptance of terms</h2>
            <p>
              By accessing or using the Monerium Bridge Portal (the “Service”), you agree
              to be bound by these Terms of Service. If you do not agree, do not use the
              Service.
            </p>

            <h2>2. Nature of the service</h2>
            <p>
              At this stage, the Service is primarily an informational website describing a
              financial and blockchain integration concept and its future capabilities. Any
              future transactional or account-based functionality may be governed by
              additional terms.
            </p>

            <h2>3. No financial, legal, or tax advice</h2>
            <p>
              Content made available through the Service is provided for general information
              only and does not constitute financial, investment, legal, or tax advice.
            </p>

            <h2>4. Eligibility</h2>
            <p>
              You may use the Service only if you are legally capable of entering into
              binding agreements under applicable law.
            </p>

            <h2>5. Acceptable use</h2>
            <p>
              You agree not to misuse the Service, interfere with its operation, attempt
              unauthorized access, upload malicious code, or use the Service in violation of
              applicable law or regulation.
            </p>

            <h2>6. Intellectual property</h2>
            <p>
              Unless otherwise stated, the content, branding, design, and software related
              to the Service are protected by applicable intellectual property laws.
            </p>

            <h2>7. Third-party services</h2>
            <p>
              The Service may reference or integrate with third-party infrastructure,
              wallets, blockchain networks, analytics providers, or payment-related tools.
              We are not responsible for third-party services outside our control.
            </p>

            <h2>8. Availability</h2>
            <p>
              We may modify, suspend, restrict, or discontinue any part of the Service at
              any time without liability.
            </p>

            <h2>9. Disclaimer of warranties</h2>
            <p>
              The Service is provided on an “as is” and “as available” basis, without
              warranties of any kind, to the fullest extent permitted by law.
            </p>

            <h2>10. Limitation of liability</h2>
            <p>
              To the fullest extent permitted by law, we are not liable for indirect,
              incidental, special, consequential, or punitive damages arising from or related
              to use of the Service.
            </p>

            <h2>11. Indemnification</h2>
            <p>
              You agree to indemnify and hold harmless the operator of the Service from
              claims arising from misuse of the Service or violation of these Terms.
            </p>

            <h2>12. Compliance and restricted use</h2>
            <p>
              You are responsible for ensuring that your use of the Service complies with all
              laws, regulations, sanctions, and restrictions applicable to you.
            </p>

            <h2>13. Changes to the terms</h2>
            <p>
              We may revise these Terms from time to time. Continued use of the Service
              after changes become effective constitutes acceptance of the updated Terms.
            </p>

            <h2>14. Contact</h2>
            <p>
              Replace this section with your legal or operational contact details before
              production use.
            </p>
          </div>

          <Link href="/privacy-policy" className="text-link">
            Read the Privacy Policy
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
