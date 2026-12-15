import Link from "next/link";
import { ArrowIcon } from "../theme";

const PAGES = [
  { href: "/about", label: "About" },
  { href: "/work", label: "Work" },
  { href: "/events", label: "Events" },
  { href: "/contact", label: "Contact" },
];

const LINK_CLASS =
  "text-sm text-white/75 transition-colors hover:text-white";

export default function Footer() {
  return (
    <footer className="w-full bg-[#111714] text-white">
      <div className="shell py-10 sm:py-14">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr_1.15fr] lg:gap-12">
          <div className="text-left">
            <Link
              href="/"
              className="text-2xl font-semibold tracking-[-0.03em]"
            >
              Quex<span className="text-[#69bd83]">lab</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-6 text-white/70">
              An independent software studio building apps, websites, and
              digital products.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 text-left">
            <div>
              <h2 className="text-sm font-semibold">Pages</h2>
              <ul className="mt-4 grid gap-3">
                {PAGES.map(({ href, label }) => (
                  <li key={href}>
                    <Link href={href} className={LINK_CLASS}>
                      {label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/privacy" className={LINK_CLASS}>
                    Privacy
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-sm font-semibold">Our work</h2>
              <ul className="mt-4 grid gap-3">
                <li>
                  <Link href="/work/agriquex-hub" className={LINK_CLASS}>
                    Agriquex Hub
                  </Link>
                </li>
                <li>
                  <Link href="/work/adinkra-match" className={LINK_CLASS}>
                    Adinkra Match
                  </Link>
                </li>
                <li>
                  <a
                    href="https://www.chardagrocorporatives.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={LINK_CLASS}
                  >
                    Chard Agro
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <aside className="border border-white/15 border-l-2 border-l-leaf p-5 text-left sm:p-6">
            <h2 className="text-xl font-semibold">
              Have a project in mind?
            </h2>
            <p className="mt-3 text-sm leading-6 text-white/70">
              Tell us what you need to build. We’ll discuss your goals and a
              practical next step.
            </p>
            <Link
              href="/contact"
              className="mt-5 inline-flex items-center gap-3 border border-white/35 px-4 py-3 text-sm font-medium transition-colors hover:bg-white/10"
            >
              Talk to our team
              <ArrowIcon direction="up-right" />
            </Link>
            <a
              href="mailto:agriquex@gmail.com"
              className="mt-4 block text-sm text-white/75 underline decoration-white/30 underline-offset-4 hover:text-white"
            >
              agriquex@gmail.com
            </a>
          </aside>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/15 pt-5 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Quexlab Technologies.</span>
          <span>Software studio in Ghana</span>
        </div>
      </div>
    </footer>
  );
}
