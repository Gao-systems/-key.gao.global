import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col flex-1">
      <Nav />
      <main className="flex-1">
        <Hero />
        <Features />
        <Security />
      </main>
      <Footer />
    </div>
  );
}

/* ── Nav ─────────────────────────────────────────────────────────────────── */
function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#252545] bg-[#0d0d1a]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-2.5">
          <Image
            src="/gaokey-logo.svg"
            alt="Gaokey logo"
            width={32}
            height={32}
            className="rounded-lg"
          />
          <span className="text-base font-semibold tracking-tight text-[#f0f0f5]">
            Gaokey
          </span>
        </div>
        <a
          href="#download"
          className="rounded-full bg-[#e8a020] px-5 py-2 text-sm font-semibold text-[#0d0d1a] transition-opacity hover:opacity-90"
        >
          Download
        </a>
      </div>
    </header>
  );
}

/* ── Hero ────────────────────────────────────────────────────────────────── */
function Hero() {
  return (
    <section className="relative overflow-hidden px-6 pb-24 pt-20 text-center">
      {/* background glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(91,61,232,0.18) 0%, transparent 70%), radial-gradient(ellipse 50% 40% at 80% 80%, rgba(232,160,32,0.10) 0%, transparent 60%)",
        }}
      />

      <div className="mx-auto max-w-3xl">
        {/* logo mark */}
        <div className="mx-auto mb-6 shadow-[0_0_60px_rgba(91,61,232,0.45)]" style={{ width: 96, height: 96 }}>
          <Image
            src="/gaokey-logo.svg"
            alt="Gaokey"
            width={96}
            height={96}
            priority
            className="rounded-[21px]"
          />
        </div>

        <h1 className="mb-4 text-5xl font-bold leading-tight tracking-tight text-[#f0f0f5] sm:text-6xl">
          Gaokey
        </h1>
        <p className="mb-4 text-xl font-medium text-[#e8a020] sm:text-2xl">
          Your wallet. Your keys. Your Gao identity.
        </p>
        <p className="mb-10 text-base leading-relaxed text-[#8e8ea0] sm:text-lg">
          Gaokey is a non-custodial EOA mobile wallet for Gao Internet. Create or import a
          wallet, store your recovery phrase in an encrypted local vault, and approve every
          signature directly on your device.
        </p>

        {/* Download buttons */}
        <div id="download" className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5">
          <a
            href="https://apps.apple.com/us/app/gaokey/id6762841510"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Download GaoKey on the App Store"
            className="inline-block transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8a020] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d0d1a] rounded-[8px]"
          >
            <Image
              src="/store-badges/app-store-badge.svg"
              alt="Download on the App Store"
              width={180}
              height={60}
              className="h-[60px] w-auto"
              unoptimized
              priority
            />
          </a>
          <a
            href="https://play.google.com/store/apps/details?id=global.gao.key"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Get GaoKey on Google Play"
            className="inline-block transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8a020] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d0d1a] rounded-[8px]"
          >
            <Image
              src="/store-badges/google-play-badge.svg"
              alt="Get it on Google Play"
              width={203}
              height={60}
              className="h-[60px] w-auto"
              unoptimized
              priority
            />
          </a>
        </div>

        <p className="mt-5 text-xs text-[#5a5a70]">
          Pre-mainnet software · External audit planned · Do not use with material funds until audit completion
        </p>
      </div>
    </section>
  );
}

/* ── Features ────────────────────────────────────────────────────────────── */
const badges = [
  "Non-custodial",
  "Local signing",
  "Encrypted local vault",
  "Recovery phrase backup",
  "GaoConnect-ready",
];

function Features() {
  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-3 text-center text-3xl font-bold tracking-tight text-[#f0f0f5] sm:text-4xl">
          What Gaokey is
        </h2>
        <p className="mb-10 text-center text-[#8e8ea0]">
          A non-custodial EOA wallet, designed around your device.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          {badges.map((b) => (
            <span
              key={b}
              className="rounded-full border border-[#252545] bg-[#13132a] px-4 py-2 text-sm font-medium text-[#f0f0f5]"
            >
              {b}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Security ────────────────────────────────────────────────────────────── */
const securityPoints = [
  { label: "No OTA updates", detail: "Every release goes through App Store & Play Store review. No hotfixes bypass you." },
  { label: "Keys never leave your device", detail: "Your recovery phrase and private keys are encrypted in a local vault. Face ID, Touch ID, or PIN unlocks the vault on this device only — they are not the key." },
  { label: "No ads. No tracking. No data selling.", detail: "Gaokey does not sell or share your data. Limited anonymized diagnostics may be collected to keep the app stable — see the Privacy Policy for details." },
  { label: "IronClaw security standard", detail: "Human authority is final. AI agents cannot sign transactions or escalate privileges without explicit user approval." },
];

function Security() {
  return (
    <section className="px-6 py-20"
      style={{ background: "linear-gradient(180deg, transparent 0%, rgba(91,61,232,0.06) 50%, transparent 100%)" }}>
      <div className="mx-auto max-w-4xl">
        <div className="mb-3 flex justify-center">
          <span className="rounded-full border border-[#e8a020]/30 bg-[#e8a020]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#e8a020]">
            IronClaw Security Standard
          </span>
        </div>
        <h2 className="mb-4 text-center text-3xl font-bold tracking-tight text-[#f0f0f5] sm:text-4xl">
          Security without compromise
        </h2>
        <p className="mb-12 text-center text-[#8e8ea0]">
          IronClaw security standard. No OTA updates.
          Credentials never leave your device.
        </p>

        <div className="grid gap-4 sm:grid-cols-2">
          {securityPoints.map((p) => (
            <div
              key={p.label}
              className="flex gap-4 rounded-2xl border border-[#252545] bg-[#13132a] p-6"
            >
              <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#e8a020]/15">
                <ShieldCheck />
              </div>
              <div>
                <p className="mb-1 text-sm font-semibold text-[#f0f0f5]">{p.label}</p>
                <p className="text-xs leading-relaxed text-[#8e8ea0]">{p.detail}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-[#e8a020]/20 bg-[#e8a020]/5 p-6 text-center">
          <p className="text-sm text-[#8e8ea0]">
            <span className="font-semibold text-[#e8a020]">External audit planned.</span>{" "}
            Gaokey is pre-mainnet software. An independent security audit is required and planned before mainnet deployment.
            Do not use with material funds until audit completion.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ── Footer ──────────────────────────────────────────────────────────────── */
function Footer() {
  return (
    <footer className="border-t border-[#252545] px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-[#5a5a70] sm:flex-row">
        <div className="flex items-center gap-2">
          <Image src="/gaokey-logo.svg" alt="Gaokey" width={22} height={22} className="rounded" />
          <span>
            © 2026 Toii Social LLC. All rights reserved.<br />
            GAO™ is a trademark of CryptoB Holdings Inc.<br />
            GAO products and services are published under authorization by Toii Social LLC and Toii Labs LLC, wholly owned subsidiaries of CryptoB Holdings Inc.
          </span>
        </div>
        <div className="flex flex-wrap justify-center gap-6">
          <a href="/privacy/" className="transition-colors hover:text-[#f0f0f5]">Privacy Policy</a>
          <a href="/terms/" className="transition-colors hover:text-[#f0f0f5]">Terms of Service</a>
          <a href="/risk/" className="transition-colors hover:text-[#f0f0f5]">Risk Disclosure</a>
          <a href="/security/" className="transition-colors hover:text-[#f0f0f5]">Security</a>
          <a href="/support/" className="transition-colors hover:text-[#f0f0f5]">Support</a>
        </div>
      </div>
    </footer>
  );
}

/* ── Icons ───────────────────────────────────────────────────────────────── */
function ShieldCheck() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#e8a020" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <polyline points="9 12 11 14 15 10" />
    </svg>
  );
}
