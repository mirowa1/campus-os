import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { ThemeToggle } from "@/components/ThemeToggle";
import { BUSINESS_EMAIL, SAMPLE_AD_VIDEO_URL } from "@/lib/business";

export const metadata: Metadata = {
  title: "CoreMax LLC | AI ads, content and websites for businesses",
  description:
    "CoreMax LLC makes AI ad images and videos with your logo, digital content, and simple websites for businesses.",
  openGraph: {
    title: "CoreMax LLC",
    description:
      "AI ads, content and websites for businesses.",
    url: "https://www.coremaxsystems.com",
    siteName: "CoreMax LLC",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CoreMax LLC",
    description: "AI ads, content and websites for businesses.",
  },
};

const SERVICES = [
  {
    title: "AI ad images and videos",
    body: "Short ads and product shots made with your own logo, ready for social media and your website.",
  },
  {
    title: "Digital content",
    body: "Posts, clips and graphics for your brand, so your pages stay active without the extra work.",
  },
  {
    title: "Simple websites",
    body: "A clean, mobile-friendly site for businesses that don't have one yet, or need a fresh start.",
  },
];

const NAV = [
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#products", label: "Products" },
  { href: "#contact", label: "Contact" },
];

export default function BusinessHomePage() {
  return (
    <main className="min-h-dvh">
      <header className="sticky top-0 z-20 border-b border-[var(--line)] bg-[color-mix(in_srgb,var(--bg)_85%,transparent)] backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-5 py-3 sm:px-6">
          <Link href="/" className="font-heading text-lg font-semibold tracking-tight">
            CoreMax <span className="text-[var(--muted)]">LLC</span>
          </Link>
          <nav className="hidden items-center gap-6 text-sm text-[var(--muted)] md:flex">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} className="hover:text-[var(--ink)]">
                {n.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a href="#contact" className="btn btn-primary px-4 py-2 text-sm">
              Contact us
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-5xl px-5 pb-16 pt-16 sm:px-6 md:pb-24 md:pt-24">
        <p className="text-sm font-medium uppercase tracking-[0.14em] text-[var(--accent)]">
          CoreMax LLC
        </p>
        <h1 className="font-heading mt-4 max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl md:text-6xl">
          AI ads, content, and websites for businesses
        </h1>
        <p className="mt-6 max-w-xl text-base text-[var(--muted)] md:text-lg">
          We turn your logo and products into ads people stop scrolling for, and
          build simple websites that work on every phone.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#contact" className="btn btn-primary px-6 py-3 text-base">
            Contact us
          </a>
          <a href="#work" className="btn btn-ghost px-6 py-3 text-base">
            See sample work
          </a>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="scroll-mt-20 border-t border-[var(--line)]">
        <div className="mx-auto max-w-5xl px-5 py-16 sm:px-6 md:py-20">
          <h2 className="font-heading text-2xl font-semibold md:text-3xl">Services</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {SERVICES.map((s) => (
              <div
                key={s.title}
                className="rounded-2xl border border-[var(--line)] bg-[var(--bg-elevated)] p-6"
              >
                <h3 className="font-heading text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sample work */}
      <section id="work" className="scroll-mt-20 border-t border-[var(--line)]">
        <div className="mx-auto max-w-5xl px-5 py-16 sm:px-6 md:py-20">
          <h2 className="font-heading text-2xl font-semibold md:text-3xl">Sample work</h2>
          <p className="mt-3 max-w-xl text-[var(--muted)]">
            A short coffee shop ad made with AI, from a product shot to a finished
            clip with an end card.
          </p>
          <div className="mt-8 overflow-hidden rounded-2xl border border-[var(--line)] bg-black">
            <video
              className="aspect-video w-full"
              src={SAMPLE_AD_VIDEO_URL}
              controls
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="Sample AI ad for a coffee shop"
            />
          </div>
          <p className="mt-3 text-xs text-[var(--muted)]">Sample ad made for practice.</p>
        </div>
      </section>

      {/* Products */}
      <section id="products" className="scroll-mt-20 border-t border-[var(--line)]">
        <div className="mx-auto max-w-5xl px-5 py-16 sm:px-6 md:py-20">
          <h2 className="font-heading text-2xl font-semibold md:text-3xl">Products</h2>
          <Link
            href="/app"
            className="group mt-8 grid overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--bg-elevated)] transition-colors hover:border-[var(--accent)] md:grid-cols-2"
          >
            <div className="p-6 md:p-8">
              <p className="text-sm font-medium text-[var(--accent)]">Student app</p>
              <h3 className="font-heading mt-2 text-xl font-semibold md:text-2xl">
                Coursework by CoreMax
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
                Upload your syllabus and get every deadline, grade and assessment in
                one place, with Google Calendar sync and study tools.
              </p>
              <span className="btn btn-primary mt-6 inline-flex px-5 py-2.5 text-sm">
                Open Coursework
              </span>
            </div>
            <div className="relative min-h-[220px] bg-[var(--bg-soft)]">
              <Image
                src="/landing/assessments-desktop.png"
                alt="Coursework assessments view"
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover object-top"
                unoptimized
              />
            </div>
          </Link>
          <a
            href="https://onestep.coremaxsystems.com"
            className="group mt-6 grid overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--bg-elevated)] transition-colors hover:border-[var(--accent)] md:grid-cols-2"
          >
            <div className="p-6 md:p-8">
              <p className="text-sm font-medium text-[var(--accent)]">Routine app</p>
              <h3 className="font-heading mt-2 text-xl font-semibold md:text-2xl">
                CoreMax Systems One Step
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
                Your routine, one step at a time, with a hype man coach. Built for ADHD
                brains. Free to try, no account needed.
              </p>
              <span className="btn btn-primary mt-6 inline-flex px-5 py-2.5 text-sm">
                Try One Step
              </span>
            </div>
            <div className="relative flex min-h-[220px] items-center justify-center bg-[#0b0d10]">
              <Image
                src="/landing/one-step-icon.png"
                alt="One Step app icon"
                width={160}
                height={160}
                className="rounded-3xl"
                unoptimized
              />
            </div>
          </a>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="scroll-mt-20 border-t border-[var(--line)]">
        <div className="mx-auto grid max-w-5xl gap-10 px-5 py-16 sm:px-6 md:grid-cols-[1fr_1.4fr] md:py-20">
          <div>
            <h2 className="font-heading text-2xl font-semibold md:text-3xl">Contact us</h2>
            <p className="mt-3 text-[var(--muted)]">
              Tell us about your business and what you&apos;d like made. We&apos;ll get
              back to you by email.
            </p>
            <a
              href={`mailto:${BUSINESS_EMAIL}`}
              className="mt-6 inline-block break-all font-medium text-[var(--accent)] hover:underline"
            >
              {BUSINESS_EMAIL}
            </a>
          </div>
          <ContactForm />
        </div>
      </section>

      <footer className="border-t border-[var(--line)]">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-5 py-6 text-sm text-[var(--muted)] sm:px-6">
          <p>© {new Date().getFullYear()} CoreMax LLC</p>
          <nav className="flex gap-4">
            <Link href="/app" className="hover:text-[var(--ink)]">Coursework</Link>
            <Link href="/privacy" className="hover:text-[var(--ink)]">Privacy</Link>
            <Link href="/terms" className="hover:text-[var(--ink)]">Terms</Link>
          </nav>
        </div>
      </footer>
    </main>
  );
}
