import Link from 'next/link';
import {
  ArrowRight,
  BadgeCheck,
  Banknote,
  Blocks,
  Cpu,
  Lock,
  Shield,
  Wallet,
} from 'lucide-react';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';

const capabilities = [
  {
    title: 'Fiat-to-crypto orchestration',
    description:
      'Expose how the integration can receive fiat-linked value flows and trigger deterministic execution across blockchain rails.',
    icon: Banknote,
  },
  {
    title: 'EVM execution flows',
    description:
      'Highlight token transfers, swaps, routing, and smart-contract based actions executed through the Node side of the platform.',
    icon: Blocks,
  },
  {
    title: 'Future SVM expansion',
    description:
      'Prepare the product narrative for Solana-compatible automation, bridging, and settlement flows in a later iteration.',
    icon: Cpu,
  },
  {
    title: 'Operational security',
    description:
      'Set expectations around controlled wallets, key handling, auditability, and protected automation pipelines.',
    icon: Lock,
  },
];

const architectureSteps = [
  'Java receives or coordinates the upstream business signal.',
  'Node handles chain-specific execution for EVM first, with room for SVM later.',
  'The public portal explains the product, legal pages, and future onboarding flow.',
  'A future V2 can add authentication, dashboards, and admin operations.',
];

const trustItems = [
  'Separation between orchestration logic and on-chain execution.',
  'Designed for observability, audit trails, and gradual rollout.',
  'Static-first public website, easy to host on Vercel.',
  'Clear legal surface with dedicated privacy and terms pages.',
];

const roadmap = [
  'V1: public SPA with product explanation and legal pages.',
  'V2: admin area, authentication, environment controls, and execution monitoring.',
  'V3: onboarding for third-party users and reusable workflow templates.',
];

export default function HomePage() {
  return (
    <>
      <SiteHeader />

      <main>
        <section className="hero">
          <div className="container hero-grid">
            <div>
              <span className="eyebrow">Monerium-powered automation</span>
              <h1>One public portal for your reusable fiat-to-chain integration.</h1>
              <p className="hero-copy">
                This SPA is the first public layer of your project: a clean landing page
                that explains what the integration does today, what it will support next,
                and where users can find your legal documents.
              </p>

              <div className="hero-actions">
                <a href="#capabilities" className="button button-primary">
                  Explore capabilities
                  <ArrowRight size={18} />
                </a>
                <Link href="/privacy-policy" className="button button-secondary">
                  View privacy policy
                </Link>
              </div>

              <div className="hero-pills">
                <span>Next.js 16 + App Router</span>
                <span>Vercel-ready</span>
                <span>Future admin ready</span>
              </div>
            </div>

            <div className="hero-panel card">
              <div className="status-row">
                <span className="status-dot" />
                <span>Public portal status</span>
              </div>
              <h2>Current scope</h2>
              <ul className="check-list">
                <li>
                  <BadgeCheck size={18} /> Product overview for stakeholders and future users
                </li>
                <li>
                  <BadgeCheck size={18} /> Legal pages for privacy policy and terms of service
                </li>
                <li>
                  <BadgeCheck size={18} /> Clear positioning for Java orchestration + Node execution
                </li>
                <li>
                  <BadgeCheck size={18} /> Structure prepared for a future authenticated admin area
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section id="capabilities" className="section">
          <div className="container">
            <div className="section-heading">
              <span className="eyebrow">Capabilities</span>
              <h2>What this integration can communicate to the market</h2>
              <p>
                Even before V2, the public website should explain the technical and
                product value in plain language.
              </p>
            </div>

            <div className="card-grid four-columns">
              {capabilities.map((item) => {
                const Icon = item.icon;
                return (
                  <article key={item.title} className="card feature-card">
                    <div className="icon-wrap">
                      <Icon size={22} />
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="architecture" className="section section-muted">
          <div className="container two-column-layout">
            <div>
              <span className="eyebrow">Architecture narrative</span>
              <h2>Simple enough for a landing page, credible enough for technical readers</h2>
              <ol className="step-list">
                {architectureSteps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>

            <div className="card stack-card">
              <h3>Suggested public stack message</h3>
              <div className="stack-row">
                <Wallet size={18} />
                <span>Monerium-based flow coordination</span>
              </div>
              <div className="stack-row">
                <Shield size={18} />
                <span>Java orchestration for business logic and upstream events</span>
              </div>
              <div className="stack-row">
                <Blocks size={18} />
                <span>Node workers for chain execution and automation</span>
              </div>
              <div className="stack-row">
                <Lock size={18} />
                <span>Legal, security, and trust surface hosted on Vercel</span>
              </div>
            </div>
          </div>
        </section>

        <section id="security" className="section">
          <div className="container two-column-layout">
            <div className="card trust-card">
              <h3>Trust and compliance positioning</h3>
              <ul className="check-list compact">
                {trustItems.map((item) => (
                  <li key={item}>
                    <BadgeCheck size={18} /> {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <span className="eyebrow">Security posture</span>
              <h2>Say the right things early</h2>
              <p>
                For this stage, the goal is not to expose deep internal details. The goal is
                to show that the platform is being built with controlled execution, legal
                clarity, and future operational governance in mind.
              </p>
              <p>
                That matters if later you turn this into a reusable service for more people.
              </p>
            </div>
          </div>
        </section>

        <section id="roadmap" className="section section-muted">
          <div className="container">
            <div className="section-heading">
              <span className="eyebrow">Roadmap</span>
              <h2>Built to evolve in layers</h2>
            </div>

            <div className="card-grid three-columns">
              {roadmap.map((item, index) => (
                <article key={item} className="card roadmap-card">
                  <span className="roadmap-index">0{index + 1}</span>
                  <p>{item}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section cta-section">
          <div className="container card cta-card">
            <div>
              <span className="eyebrow">Ready for the next step</span>
              <h2>Launch the public shell now. Add the admin later.</h2>
              <p>
                This gives you a clean public presence immediately while keeping the codebase
                ready for future expansion.
              </p>
            </div>

            <div className="cta-links">
              <Link href="/terms-of-service" className="button button-primary">
                Review terms
              </Link>
              <Link href="/privacy-policy" className="button button-secondary">
                Review privacy
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
