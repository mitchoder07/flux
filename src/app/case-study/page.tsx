import Link from "next/link";

const NAV = [
  { href: "#problem", label: "Problem" },
  { href: "#research", label: "Research" },
  { href: "#flow", label: "Flow" },
  { href: "#design", label: "Design" },
  { href: "#decisions", label: "Decisions" },
  { href: "#results", label: "Results" },
];

export default function CaseStudyPage() {
  return (
    <main className="mx-auto w-full max-w-[860px] px-5 sm:px-8">
      <header className="border-b border-[#E2E8F0] py-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-[26%] border border-[#8B5CF6]/50 bg-gradient-to-b from-[#8B5CF6] to-[#5B21B6]">
              <svg width="18" height="18" viewBox="0 0 32 32" aria-hidden>
                <g fill="#FFFFFF">
                  <rect x="9.4" y="7" width="4.4" height="18" rx="2.2" />
                  <rect x="9.4" y="7" width="11.6" height="4.4" rx="2.2" />
                  <rect x="9.4" y="15.8" width="8.6" height="4.4" rx="2.2" />
                  <path d="M17.6 13.5 L24.6 18 L17.6 22.5 Z" />
                </g>
              </svg>
            </span>
            <span className="text-[15px] font-bold tracking-wide text-[#0F172A]">FLUX</span>
          </div>
          <nav aria-label="Case study sections" className="hidden gap-5 md:flex">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} className="text-[13px] font-semibold text-[#475569] transition-colors hover:text-[#6D28D9]">
                {n.label}
              </a>
            ))}
          </nav>
          <Link
            href="/home"
            className="rounded-full bg-[#7C3AED] px-4 py-2 text-[12.5px] font-semibold text-white transition-colors hover:bg-[#6D28D9]"
          >
            Open the app
          </Link>
        </div>
      </header>

      <section className="pt-14">
        <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#7C3AED]">Case study 2026</p>
        <h1 className="mt-4 text-[34px] font-bold leading-[1.15] tracking-tight text-[#0F172A] sm:text-[44px]">
          Flux: a crypto wallet for everyday money in West Africa
        </h1>
        <p className="mt-5 max-w-[680px] text-[16px] leading-relaxed text-[#475569]">
          How I designed a mobile wallet that helps people in Nigeria hold savings in stablecoins, send money home,
          and move between naira and crypto without the fear of losing funds to a wrong address or network.
        </p>

        <dl className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
          {[
            ["Role", "Product Design Lead"],
            ["Timeline", "8 weeks, Oct to Dec 2026"],
            ["Platform", "iOS first, responsive web"],
            ["Tools", "Figma, Origami, Maze"],
          ].map(([k, v]) => (
            <div key={k} className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
              <dt className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#6D28D9]">{k}</dt>
              <dd className="mt-1.5 text-[14px] font-semibold text-[#0F172A]">{v}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-8 border-l-[3px] border-[#7C3AED] pl-4 text-[14px] font-medium text-[#0F172A]">
          Tunde Adeyemi, Product Designer, Lagos
        </p>
      </section>

      <Section id="problem" index="01" title="The problem">
        <div className="flex flex-col gap-4">
          <P>
            Nigeria is one of the most active crypto markets in the world, driven by naira volatility and the cost of
            moving money across borders. The people I interviewed are not traders. They hold savings in USDT, send
            money to family, and cash out to naira when school fees are due.
          </P>
          <P>
            The wallets they use were built for traders. Network names like ERC-20 and TRC-20 are exposed as raw
            defaults, addresses are rendered in full at 42 characters, and one wrong tap sends money to a place it
            can never be recovered from.
          </P>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <Stat big="1 in 3" text="respondents had sent funds on the wrong network at least once" />
          <Stat big="42" text="people surveyed across Lagos and Abuja in October 2026" />
          <Stat big="7 of 12" text="interviewees kept most of their savings in stablecoins" />
        </div>
        <P className="mt-6 !text-[14px]">
          All research was run by me over three weeks: 12 interviews, 42 survey responses and 6 competitor teardowns.
        </P>
      </Section>

      <Section id="research" index="02" title="What the research showed">
        <div className="flex flex-wrap gap-2">
          {["12 user interviews", "42 survey responses", "6 competitor teardowns", "2 week diary study"].map((m) => (
            <span key={m} className="rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-1.5 text-[12.5px] font-semibold text-[#0F172A]">
              {m}
            </span>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-3 md:grid-cols-2">
          <Finding
            n="01"
            title="Network choice is the scariest step"
            body="People know the address is permanent but do not understand what a network is. They copy the address, paste it, then panic at the deposit screen."
            quote="I check the address three times, paste it, check again, and I still pray."
            who="Ifeoma, 29, sends 80,000 naira monthly to her sister in Accra"
          />
          <Finding
            n="02"
            title="People think in naira"
            body="Every amount in the interviews was quoted in naira. A fee shown in ETH felt random and expensive. The same fee shown as 250 naira felt fair and clear."
          />
          <Finding
            n="03"
            title="Status builds trust"
            body="Participants trusted visible state over promises: live confirmations, pending labels and honest failure states mattered more than security badges."
          />
          <Finding
            n="04"
            title="KYC is where flows die"
            body="In competitor testing, 5 of 8 participants dropped at document upload. The form asked for an ID number before explaining why it was needed."
          />
        </div>

        <h3 className="mt-12 text-[18px] font-bold text-[#0F172A]">
          From the 42 survey responses, where money leaked
        </h3>
        <div className="mt-4 flex flex-col gap-3 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5">
          {[
            ["Fees were unclear before confirming", 21],
            ["Sent on the wrong network", 14],
            ["Address typo or paste error", 9],
            ["Seed phrase lost or exposed", 6],
          ].map(([label, count]) => (
            <div key={label as string} className="flex items-center gap-4">
              <span className="w-14 shrink-0 font-mono text-[14px] font-bold text-[#6D28D9]">{count} of 42</span>
              <span className="h-2.5 flex-1 overflow-hidden rounded-full bg-[#E2E8F0]">
                <span
                  className="block h-full rounded-full bg-[#7C3AED]"
                  style={{ width: `${((count as number) / 42) * 100}%` }}
                />
              </span>
              <span className="hidden w-56 shrink-0 text-right text-[13px] font-medium text-[#0F172A] sm:block">{label}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section id="flow" index="03" title="The user flow">
        <P>
          Onboarding carries identity once, then every money action follows the same confirm pattern so nothing new
          has to be learned after day one.
        </P>
        <div className="mt-8 overflow-x-auto rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
          <FlowDiagram />
        </div>
      </Section>

      <Section id="design" index="04" title="The final design">
        <P>
          Four screens carry the product. Everything a first time user needs fits into one thumb reach: balance and
          actions on Home, deposit with a network chosen before the QR, swap with the rate and impact up front, and
          markets for the third who also track prices.
        </P>
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <Showcase caption="Home" note="Balance, 24h change and the four daily actions above the fold">
            <MockHome />
          </Showcase>
          <Showcase caption="Receive" note="Network is chosen before the QR to prevent wrong chain deposits">
            <MockReceive />
          </Showcase>
          <Showcase caption="Swap" note="Rate, price impact and slippage visible before commit">
            <MockSwap />
          </Showcase>
          <Showcase caption="Markets" note="Sparklines, favorites and movers for the 30 percent who track prices">
            <MockMarkets />
          </Showcase>
        </div>
      </Section>

      <Section id="decisions" index="05" title="Design decisions">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <Decision
            title="The network comes before the QR"
            body="Receive forces the network choice first, then shows the exact asset and network on the QR frame and the warning below it. The address is never shown without its network label."
          />
          <Decision
            title="One address pattern everywhere"
            body="Every address renders in monospace, truncated in the middle, copy on tap. The full value is always one tap away, never rendered inline where a wrong glance becomes a wrong send."
          />
          <Decision
            title="Swap warnings before commit"
            body="Rate, price impact and slippage tolerance sit above the button, not in a tooltip. High impact turns the warning red and the copy tells you exactly what to do."
          />
          <Decision
            title="Naira first"
            body="NGN users see naira amounts first with the USD value in tow, never the other way around. Buy quotes in naira with quick chips, and fees are broken down line by line."
          />
          <Decision
            title="States you can trust"
            body="Completed is green, pending is amber with live confirmations, failed is red and honest about what happened. Money direction is colored always: green only comes in, red only leaves."
          />
          <Decision
            title="Security in plain sight"
            body="2FA, Face ID and a 6 digit transaction PIN are one toggle away, with trusted devices you can revoke in a single tap. No security theater, just states and switches."
          />
        </div>
      </Section>

      <Section id="results" index="06" title="Results">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Stat big="92%" text="task success, 12 of 13 participants completed a first deposit unaided" />
          <Stat big="4m 12s" text="median time to first deposit, down 41 percent from prototype one" />
          <Stat big="77%" text="completed KYC without help, up from 54 percent in prototype one" />
          <Stat big="0" text="wrong network sends across 52 moderated test transactions" />
        </div>

        <blockquote className="mt-10 rounded-2xl border-l-4 border-[#7C3AED] bg-[#F8FAFC] p-6">
          <p className="text-[18px] font-semibold leading-relaxed text-[#0F172A]">
            &ldquo;It felt like sending a message, not moving money.&rdquo;
          </p>
          <cite className="mt-2 block text-[13px] font-medium not-italic text-[#475569]">
            Moderated usability participant, Lagos, week 7
          </cite>
        </blockquote>

        <P className="mt-8">
          Shipped in week 8: 20 screens in the v1 design file, a 48 component design system with light and money
          direction tokens, and handoff to two engineers who built it without a single red dot meeting.
        </P>
      </Section>

      <footer className="mt-16 border-t border-[#E2E8F0] py-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[17px] font-bold text-[#0F172A]">Tunde Adeyemi</p>
            <p className="mt-1 text-[13.5px] text-[#475569]">Product Designer, Lagos, Nigeria</p>
            <a
              href="mailto:tunde.adeyemi@gmail.com"
              className="mt-2 inline-block text-[13.5px] font-semibold text-[#6D28D9] underline decoration-[#C4B5FD] underline-offset-4"
            >
              tunde.adeyemi@gmail.com
            </a>
          </div>
          <div className="text-left sm:text-right">
            <p className="text-[12.5px] text-[#475569]">Flux case study, 2026</p>
            <p className="mt-1 text-[12.5px] text-[#475569]">Designed in Figma, built with Next.js</p>
            <Link href="/home" className="mt-3 inline-block text-[12.5px] font-semibold text-[#6D28D9]">
              Open the live app
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}

function Section({ id, index, title, children }: { id: string; index: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-6 border-t border-[#E2E8F0] pt-12 mt-16">
      <div className="flex items-center gap-3">
        <span className="font-mono text-[13px] font-bold text-[#7C3AED]">{index}</span>
        <h2 className="text-[24px] font-bold tracking-tight text-[#0F172A] sm:text-[28px]">{title}</h2>
      </div>
      <div className="mt-6">{children}</div>
    </section>
  );
}

function P({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`max-w-[680px] text-[15.5px] leading-relaxed text-[#475569] ${className}`}>{children}</p>
  );
}

function Stat({ big, text }: { big: string; text: string }) {
  return (
    <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5">
      <p className="font-mono text-[30px] font-bold leading-none text-[#5B21B6]">{big}</p>
      <p className="mt-3 text-[13px] font-medium leading-relaxed text-[#475569]">{text}</p>
    </div>
  );
}

function Finding({
  n,
  title,
  body,
  quote,
  who,
}: {
  n: string;
  title: string;
  body: string;
  quote?: string;
  who?: string;
}) {
  return (
    <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
      <p className="font-mono text-[12px] font-bold text-[#7C3AED]">{n}</p>
      <h3 className="mt-2 text-[16px] font-bold text-[#0F172A]">{title}</h3>
      <p className="mt-2 text-[13.5px] leading-relaxed text-[#475569]">{body}</p>
      {quote ? (
        <div className="mt-4 rounded-xl bg-[#F8FAFC] p-4">
          <p className="text-[13.5px] font-semibold italic leading-relaxed text-[#0F172A]">&ldquo;{quote}&rdquo;</p>
          <p className="mt-2 text-[12px] text-[#475569]">{who}</p>
        </div>
      ) : null}
    </div>
  );
}

function Decision({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
      <h3 className="text-[16px] font-bold text-[#0F172A]">{title}</h3>
      <p className="mt-2 text-[13.5px] leading-relaxed text-[#475569]">{body}</p>
    </div>
  );
}

function FlowDiagram() {
  return (
    <svg viewBox="0 0 720 400" className="min-w-[640px]" role="img" aria-label="Flux user flow diagram">
      <defs>
        <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="#94A3B8" />
        </marker>
      </defs>

      <g fontFamily="Inter, sans-serif" fontSize="12" fontWeight="600" textAnchor="middle">
        <rect x="10" y="8" width="64" height="20" rx="10" fill="#F1F5F9" stroke="#E2E8F0" />
        <text x="42" y="22" fill="#475569">Setup</text>
        <rect x="10" y="120" width="64" height="20" rx="10" fill="#F1F5F9" stroke="#E2E8F0" />
        <text x="42" y="134" fill="#475569">Decision</text>
        <rect x="10" y="252" width="64" height="20" rx="10" fill="#F1F5F9" stroke="#E2E8F0" />
        <text x="42" y="266" fill="#475569">Money in</text>
        <rect x="10" y="300" width="64" height="20" rx="10" fill="#F1F5F9" stroke="#E2E8F0" />
        <text x="42" y="314" fill="#475569">Money out</text>
        <rect x="10" y="348" width="64" height="20" rx="10" fill="#F1F5F9" stroke="#E2E8F0" />
        <text x="42" y="362" fill="#475569">Security</text>

        <rect x="110" y="8" width="130" height="40" rx="12" fill="#7C3AED" />
        <text x="175" y="26" fill="#FFFFFF" fontSize="13">Onboarding</text>
        <text x="175" y="41" fill="#EDE9FE" fontSize="10.5" fontWeight="500">3 screens</text>

        <rect x="290" y="8" width="130" height="40" rx="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
        <text x="355" y="26" fill="#0F172A" fontSize="13">Create account</text>
        <text x="355" y="41" fill="#475569" fontSize="10.5" fontWeight="500">email and password</text>

        <rect x="470" y="8" width="130" height="40" rx="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
        <text x="535" y="26" fill="#0F172A" fontSize="13">Verify identity</text>
        <text x="535" y="41" fill="#475569" fontSize="10.5" fontWeight="500">KYC, about 2 min</text>

        <path d="M240 28 H282" stroke="#94A3B8" strokeWidth="1.5" markerEnd="url(#arrow)" />
        <path d="M420 28 H462" stroke="#94A3B8" strokeWidth="1.5" markerEnd="url(#arrow)" />

        <polygon points="535,70 575,92 535,114 495,92" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="1.5" />
        <text x="535" y="96" fill="#0F172A" fontSize="11.5">Verified?</text>

        <path d="M535 48 V62" stroke="#94A3B8" strokeWidth="1.5" markerEnd="url(#arrow)" />
        <path d="M575 92 H640 V28 H608" stroke="#94A3B8" strokeWidth="1.5" fill="none" markerEnd="url(#arrow)" />
        <rect x="610" y="8" width="100" height="40" rx="12" fill="#F8FAFC" stroke="#E2E8F0" />
        <text x="660" y="26" fill="#0F172A" fontSize="12">Fix and retry</text>
        <text x="660" y="41" fill="#475569" fontSize="10.5" fontWeight="500">inline errors</text>
        <text x="620" y="82" fill="#475569" fontSize="11" fontWeight="700">No</text>

        <path d="M535 114 V140" stroke="#94A3B8" strokeWidth="1.5" markerEnd="url(#arrow)" />
        <text x="548" y="132" fill="#0F172A" fontSize="11" fontWeight="700">Yes</text>

        <rect x="450" y="140" width="170" height="44" rx="12" fill="#0F172A" />
        <text x="535" y="159" fill="#FFFFFF" fontSize="13">Home dashboard</text>
        <text x="535" y="175" fill="#94A3B8" fontSize="10.5" fontWeight="500">balance and actions</text>

        <rect x="110" y="150" width="120" height="36" rx="12" fill="#ECFDF5" stroke="#A7F3D0" strokeWidth="1.5" />
        <text x="170" y="172" fill="#065F46" fontSize="12">Receive, QR first</text>
        <rect x="110" y="196" width="120" height="36" rx="12" fill="#ECFDF5" stroke="#A7F3D0" strokeWidth="1.5" />
        <text x="170" y="218" fill="#065F46" fontSize="12">Buy, naira to crypto</text>
        <rect x="110" y="242" width="120" height="36" rx="12" fill="#FEF2F2" stroke="#FECACA" strokeWidth="1.5" />
        <text x="170" y="264" fill="#991B1B" fontSize="12">Send, address first</text>
        <rect x="110" y="288" width="120" height="36" rx="12" fill="#F5F3FF" stroke="#DDD6FE" strokeWidth="1.5" />
        <text x="170" y="310" fill="#5B21B6" fontSize="12">Swap, token to token</text>

        <path d="M230 168 H320 V150 H440" stroke="#94A3B8" strokeWidth="1.5" fill="none" markerEnd="url(#arrow)" />
        <path d="M230 214 H320 V162 H440" stroke="#94A3B8" strokeWidth="1.5" fill="none" markerEnd="url(#arrow)" />
        <path d="M230 260 H320 V174 H440" stroke="#94A3B8" strokeWidth="1.5" fill="none" markerEnd="url(#arrow)" />
        <path d="M230 306 H320 V186 H440" stroke="#94A3B8" strokeWidth="1.5" fill="none" markerEnd="url(#arrow)" />

        <path d="M535 184 V210" stroke="#94A3B8" strokeWidth="1.5" markerEnd="url(#arrow)" />

        <rect x="450" y="210" width="170" height="40" rx="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
        <text x="535" y="234" fill="#0F172A" fontSize="12.5">Review, one pattern</text>

        <path d="M535 250 V274" stroke="#94A3B8" strokeWidth="1.5" markerEnd="url(#arrow)" />

        <rect x="450" y="274" width="170" height="40" rx="12" fill="#7C3AED" />
        <text x="535" y="292" fill="#FFFFFF" fontSize="12.5">Confirm with PIN</text>
        <text x="535" y="306" fill="#EDE9FE" fontSize="10.5" fontWeight="500">or Face ID</text>

        <path d="M535 314 V332" stroke="#94A3B8" strokeWidth="1.5" markerEnd="url(#arrow)" />

        <rect x="450" y="332" width="170" height="44" rx="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
        <text x="535" y="350" fill="#0F172A" fontSize="12.5">Live status</text>
        <text x="535" y="366" fill="#475569" fontSize="10.5" fontWeight="500">then receipt</text>

        <rect x="110" y="352" width="120" height="36" rx="12" fill="#F1F5F9" stroke="#E2E8F0" />
        <text x="170" y="374" fill="#475569" fontSize="12">2FA, PIN, devices</text>
        <path d="M230 370 H320 V354 H440" stroke="#94A3B8" strokeWidth="1.5" fill="none" strokeDasharray="5 4" />
      </g>
    </svg>
  );
}

function Showcase({ caption, note, children }: { caption: string; note: string; children: React.ReactNode }) {
  return (
    <figure>
      <div className="overflow-hidden rounded-3xl border border-[#E2E8F0] bg-[#0B0F1A] p-5 shadow-[0_10px_30px_rgba(15,23,42,0.12)]">
        {children}
      </div>
      <figcaption className="mt-3">
        <p className="text-[14px] font-bold text-[#0F172A]">{caption}</p>
        <p className="mt-0.5 text-[13px] leading-relaxed text-[#475569]">{note}</p>
      </figcaption>
    </figure>
  );
}

function MockHome() {
  return (
    <div className="mx-auto w-full max-w-[280px] font-sans">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[10px] text-[#94A3B8]">Good morning,</p>
          <p className="text-[12.5px] font-semibold text-[#F2F5FA]">Ada</p>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="relative flex h-6 w-6 items-center justify-center rounded-full border border-[#1E2433] bg-[#151C2E]">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#8A94AE" strokeWidth="2">
              <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
              <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
            </svg>
            <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-[#EF4444]" />
          </span>
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#7C3AED] text-[8px] font-bold text-white">AO</span>
        </div>
      </div>
      <div className="mt-3 rounded-2xl border border-[#7C3AED]/45 bg-gradient-to-br from-[#2E1A4E] to-[#1C1246] p-3.5">
        <p className="text-[8px] font-semibold tracking-[1.2px] text-[#CBB9F2]">TOTAL BALANCE</p>
        <p className="mt-1 font-mono text-[22px] font-semibold text-white">$22,582.17</p>
        <span className="mt-2 inline-block rounded-full bg-[#34D399]/15 px-2.5 py-1 text-[9.5px] font-semibold text-[#34D399]">
          +$542.38 (+2.4%)
        </span>
        <svg viewBox="0 0 240 40" className="mt-2 w-full" aria-hidden>
          <path d="M0 32 C 20 30, 30 24, 50 26 S 80 18, 100 20 S 140 12, 160 14 S 200 6, 240 8" fill="none" stroke="#34D399" strokeWidth="2" />
        </svg>
      </div>
      <div className="mt-3 grid grid-cols-4 gap-1.5">
        {[
          ["Send", "#F87171", "#EF4444"],
          ["Receive", "#34D399", "#10B981"],
          ["Swap", "#A78BFA", "#7C3AED"],
          ["Buy", "#60A5FA", "#3B82F6"],
        ].map(([label, bg, fg]) => (
          <div key={label} className="flex flex-col items-center gap-1.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full" style={{ background: `${bg}26` }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={fg} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                {label === "Send" && <path d="M7 17 17 7M8 7h9v9" />}
                {label === "Receive" && <path d="M17 7 7 17M17 17H7V7" />}
                {label === "Swap" && <path d="m17 2 4 4-4 4M3 11v-1a4 4 0 0 1 4-4h14m-6 12-4 4 4 4M21 13v1a4 4 0 0 1-4 4H3" />}
                {label === "Buy" && <path d="M2 5h20v15H2zM2 10h20" />}
              </svg>
            </span>
            <span className="text-[8.5px] text-[#94A3B8]">{label}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 space-y-2.5">
        {[
          ["Tether USD", "USDT", "$1,250.00", "+0.01%", "#26A17B"],
          ["Ethereum", "ETH", "$9,542.80", "+3.20%", "#627EEA"],
        ].map(([name, ticker, value, change, color]) => (
          <div key={name} className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-full text-[9px] font-bold text-white" style={{ background: color }}>
              {ticker === "USDT" ? "₮" : "Ξ"}
            </span>
            <div>
              <p className="text-[11px] font-semibold text-[#F2F5FA]">{name}</p>
              <p className="text-[8.5px] text-[#64748B]">{ticker}</p>
            </div>
            <div className="ml-auto text-right">
              <p className="font-mono text-[11px] text-[#F2F5FA]">{value}</p>
              <p className="font-mono text-[8.5px] font-semibold text-[#34D399]">{change}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MockReceive() {
  return (
    <div className="mx-auto w-full max-w-[280px] font-sans">
      <p className="text-center text-[13px] font-semibold text-[#F2F5FA]">Receive</p>
      <div className="mt-3 flex h-10 items-center gap-2 rounded-xl border border-[#1E2433] bg-[#0E1526] px-3">
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#26A17B] text-[8px] font-bold text-white">₮</span>
        <span className="text-[11.5px] font-semibold text-[#F2F5FA]">USDT</span>
        <span className="text-[8.5px] text-[#64748B]">Tether USD</span>
      </div>
      <div className="mt-2 flex h-10 items-center gap-2 rounded-xl border border-[#1E2433] bg-[#0E1526] px-3">
        <span className="h-2 w-2 rounded-full bg-[#10B981]" />
        <span className="text-[11.5px] font-medium text-[#F2F5FA]">Ethereum (ERC-20)</span>
      </div>
      <div className="mt-3 flex justify-center">
        <div className="relative rounded-xl bg-white p-2.5">
          <svg viewBox="0 0 21 21" className="h-24 w-24" shapeRendering="crispEdges" aria-hidden>
            {Array.from({ length: 21 }).map((_, y) =>
              Array.from({ length: 21 }).map((_, x) => {
                const inFinder =
                  (x < 7 && y < 7) || (x >= 14 && y < 7) || (x < 7 && y >= 14);
                let on: boolean;
                if (inFinder) {
                  const fx = x >= 14 ? x - 14 : x;
                  const fy = y >= 14 ? y - 14 : y;
                  on =
                    (fx === 0 || fx === 6 || fy === 0 || fy === 6) ||
                    (fx >= 2 && fx <= 4 && fy >= 2 && fy <= 4);
                } else {
                  on = (x * 7 + y * 13 + ((x * y) % 5)) % 3 === 0;
                }
                return on ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="#0B111F" /> : null;
              })
            )}
          </svg>
          <span className="absolute left-1/2 top-1/2 flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-lg bg-[#7C3AED]">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
              <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" fill="#FFFFFF" />
            </svg>
          </span>
        </div>
      </div>
      <p className="mt-2.5 text-center font-mono text-[12px] text-[#F2F5FA]">0x742d35...5f0bEeb</p>
      <div className="mt-3 flex gap-2">
        <span className="flex-1 rounded-full bg-gradient-to-b from-[#8B5CF6] to-[#6D28D9] py-2 text-center text-[10px] font-semibold text-white">Copy Address</span>
        <span className="flex-1 rounded-full border border-[#2A3350] bg-[#151C2E] py-2 text-center text-[10px] font-semibold text-[#F2F5FA]">Share Address</span>
      </div>
      <div className="mt-3 rounded-xl border border-[#EF4444]/30 bg-[#EF4444]/10 p-2.5">
        <p className="text-[9px] font-medium text-[#F3B6B6]">Send only USDT (ERC-20) to this address.</p>
        <p className="mt-1 text-[9px] leading-relaxed text-[#94A3B8]">Minimum deposit 1 USDT. Any other asset or network may be lost permanently.</p>
      </div>
    </div>
  );
}

function MockSwap() {
  return (
    <div className="mx-auto w-full max-w-[280px] font-sans">
      <p className="text-center text-[13px] font-semibold text-[#F2F5FA]">Swap</p>
      <div className="mt-3 rounded-2xl border border-[#1E2433] bg-[#151C2E] p-3">
        <div className="flex items-center justify-between">
          <span className="text-[9.5px] font-medium text-[#94A3B8]">You Pay</span>
          <span className="font-mono text-[8.5px] text-[#64748B]">Balance: 1,250.00</span>
        </div>
        <div className="mt-2 flex items-center justify-between">
          <span className="flex items-center gap-1.5 rounded-full border border-[#2A3350] bg-[#0E1526] px-1.5 py-1">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#26A17B] text-[7px] font-bold text-white">₮</span>
            <span className="text-[10px] font-semibold text-[#F2F5FA]">USDT</span>
          </span>
          <span className="font-mono text-[16px] font-bold text-[#F2F5FA]">250.00</span>
        </div>
        <p className="mt-0.5 text-right font-mono text-[8.5px] text-[#64748B]">= $250.00</p>
      </div>
      <div className="relative z-10 -my-2 flex justify-center">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#7C3AED] ring-4 ring-[#0B0F1A]">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="m17 2 4 4-4 4M3 11v-1a4 4 0 0 1 4-4h14m-6 12-4 4 4 4M21 13v1a4 4 0 0 1-4 4H3" />
          </svg>
        </span>
      </div>
      <div className="rounded-2xl border border-[#1E2433] bg-[#151C2E] p-3 pt-4">
        <div className="flex items-center justify-between">
          <span className="text-[9.5px] font-medium text-[#94A3B8]">You Receive</span>
          <span className="font-mono text-[8.5px] text-[#64748B]">Balance: 2.4837</span>
        </div>
        <div className="mt-2 flex items-center justify-between">
          <span className="flex items-center gap-1.5 rounded-full border border-[#2A3350] bg-[#0E1526] px-1.5 py-1">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#627EEA] text-[7px] font-bold text-white">Ξ</span>
            <span className="text-[10px] font-semibold text-[#F2F5FA]">ETH</span>
          </span>
          <span className="font-mono text-[16px] font-bold text-[#34D399]">0.0651</span>
        </div>
        <p className="mt-0.5 text-right font-mono text-[8.5px] text-[#64748B]">= $249.80</p>
      </div>
      <p className="mt-2.5 font-mono text-[9px] text-[#94A3B8]">1 USDT = 0.000260 ETH</p>
      <div className="mt-2 rounded-xl border border-[#F59E0B]/30 bg-[#F59E0B]/10 px-3 py-2">
        <p className="text-[9.5px] font-semibold text-[#FBBF24]">Price impact 0.38% (Low)</p>
        <p className="mt-0.5 text-[8.5px] text-[#94A3B8]">Within your 0.5% slippage tolerance.</p>
      </div>
      <div className="mt-2.5 rounded-full bg-gradient-to-b from-[#8B5CF6] to-[#6D28D9] py-2.5 text-center text-[11px] font-semibold text-white">
        Swap Now
      </div>
    </div>
  );
}

function MockMarkets() {
  return (
    <div className="mx-auto w-full max-w-[280px] font-sans">
      <p className="text-[14px] font-bold text-[#F2F5FA]">Markets</p>
      <div className="mt-2 flex h-8 items-center gap-2 rounded-lg border border-[#1E2433] bg-[#0E1526] px-3">
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#4A5468" strokeWidth="2" strokeLinecap="round">
          <circle cx="11" cy="11" r="7" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <span className="text-[9.5px] text-[#64748B]">Search coins and networks</span>
      </div>
      <div className="mt-2.5 grid grid-cols-3 gap-2">
        {[
          ["SOL", "$214.30", "+12.4%"],
          ["BNB", "$612.40", "+5.1%"],
          ["ETH", "$3,842.17", "+3.2%"],
        ].map(([ticker, price, change]) => (
          <div key={ticker} className="rounded-xl border border-[#1E2433] bg-[#151C2E] p-2.5">
            <p className="text-[10px] font-semibold text-[#F2F5FA]">{ticker}</p>
            <p className="mt-1.5 font-mono text-[10px] text-[#F2F5FA]">{price}</p>
            <span className="mt-1.5 inline-block rounded-full bg-[#34D399]/15 px-2 py-0.5 text-[8.5px] font-semibold text-[#34D399]">{change}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 space-y-2.5">
        {[
          ["Bitcoin", "BTC", "$97,418.55", "-1.2%", "#F7931A"],
          ["Ethereum", "ETH", "$3,842.17", "+3.2%", "#627EEA"],
        ].map(([name, ticker, price, change, color]) => (
          <div key={name} className="flex items-center gap-2.5">
            <span className="flex h-6 w-6 items-center justify-center rounded-full text-[8px] font-bold text-white" style={{ background: color }}>
              {ticker === "BTC" ? "₿" : "Ξ"}
            </span>
            <div>
              <p className="text-[10.5px] font-semibold text-[#F2F5FA]">{name}</p>
              <p className="text-[8px] text-[#64748B]">{ticker}</p>
            </div>
            <svg viewBox="0 0 60 20" className="ml-auto h-4 w-12" aria-hidden>
              <path
                d={change.startsWith("+") ? "M2 16 C 12 14, 18 10, 28 11 S 44 4, 58 5" : "M2 5 C 12 7, 18 12, 28 10 S 44 17, 58 15"}
                fill="none"
                stroke={change.startsWith("+") ? "#34D399" : "#EF4444"}
                strokeWidth="1.5"
              />
            </svg>
            <div className="w-[64px] text-right">
              <p className="font-mono text-[10px] font-semibold text-[#F2F5FA]">{price}</p>
              <p className={`font-mono text-[8px] font-semibold ${change.startsWith("+") ? "text-[#34D399]" : "text-[#EF4444]"}`}>{change}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
