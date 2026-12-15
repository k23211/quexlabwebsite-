import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Nav from "./components/Nav";
import { ArrowIcon } from "./theme";

export const metadata: Metadata = {
  title: "Software Studio in Ghana | Quexlab Technologies",
  description:
    "Quexlab Technologies designs and builds mobile apps, websites, games, and digital products in Kumasi, Ghana.",
};

const PROJECTS = [
  {
    title: "Agriquex Hub",
    category: "Agriculture platform · Android and iOS",
    description:
      "A platform for buying and selling, farm management, and connecting with an agriculture community.",
    image: "/agriquex-hub-1.png",
    alt: "Agriquex Hub mobile app screens",
    href: "/work/agriquex-hub",
    action: "View project",
  },
  {
    title: "Adinkra Match",
    category: "Mobile game",
    description:
      "A match-3 puzzle game featuring Adinkra symbols and patterns from Akan visual culture.",
    image: "/adinkra-match-1.png",
    alt: "Adinkra Match game screens",
    href: "/work/adinkra-match",
    action: "View project",
  },
  {
    title: "Chard Agro Cooperatives",
    category: "Client website",
    description:
      "A website for a Ghanaian agribusiness selling poultry, turkey, and goats directly to customers.",
    image: "/chard-agro-poster.png",
    alt: "Chard Agro Cooperatives poultry and livestock",
    href: "https://www.chardagrocorporatives.com",
    action: "Visit website",
    external: true,
  },
];

const SERVICES = [
  {
    title: "Mobile applications",
    text: "iOS and Android apps designed around the needs of your customers and team.",
  },
  {
    title: "Websites and platforms",
    text: "Business websites and web products that make it easy to understand what you offer.",
  },
  {
    title: "Product design",
    text: "Clear, practical interfaces shaped around real tasks and users.",
  },
  {
    title: "Agriculture technology",
    text: "Digital tools for farmers, buyers, and agriculture communities.",
  },
];

const PROCESS = [
  ["01", "Plan", "We learn about your goals, users, and requirements."],
  ["02", "Design", "We agree on the product scope and experience."],
  ["03", "Build", "We develop and test the product with you."],
  ["04", "Launch", "We prepare your product for release and next steps."],
];

export default function Home() {
  const appSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Agriquex Hub",
    operatingSystem: "ANDROID",
    applicationCategory: "BusinessApplication",
    description:
      "A platform to buy and sell, connect with a community, manage farm tools, and get help from AI, built for agriculture and open to everyone.",
    url: "https://play.google.com/store/apps/details?id=com.agriquexdata.app",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    author: {
      "@type": "Organization",
      name: "Quexlab Technologies",
      url: "https://quexlabwebsite.vercel.app/",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }}
      />

      <div className="min-h-screen">
        <section className="shell">
          <Nav />

          <div className="grid gap-10 border-b border-line py-12 sm:py-16 lg:grid-cols-2 lg:items-center lg:gap-16 lg:py-20">
            <div className="text-left">
              <p className="text-sm font-semibold text-forest">
                Software studio · Kumasi, Ghana
              </p>
              <h1 className="mt-5 max-w-2xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                We build software for real-world work.
              </h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-ink-soft sm:text-lg sm:leading-8">
                Quexlab Technologies designs and builds mobile apps, websites,
                and digital products for businesses and communities in Ghana
                and beyond.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
                <Link href="/contact" className="btn btn-dark">
                  Discuss a project
                  <ArrowIcon direction="up-right" />
                </Link>
                <Link
                  href="/work"
                  className="inline-flex items-center gap-2 text-sm font-semibold underline decoration-line underline-offset-4 transition-colors hover:text-forest"
                >
                  View our work
                  <ArrowIcon />
                </Link>
              </div>
            </div>

            <div className="relative aspect-[4/3] bg-[#edf1ea]">
              <Image
                src="/agriquex-hub-1.png"
                alt="Screens from the Agriquex Hub mobile app"
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-contain p-5 sm:p-8"
              />
            </div>
          </div>

          <p className="border-b border-line py-4 text-sm text-ink-soft">
            Independent software studio based in Kumasi, working with teams
            across Ghana and beyond.
          </p>
        </section>

        <section className="shell py-14 sm:py-20">
          <div className="flex flex-col gap-4 border-b border-line pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="text-left">
              <p className="text-sm font-semibold text-forest">Selected work</p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
                Products and websites
              </h2>
            </div>
            <Link
              href="/work"
              className="inline-flex w-fit items-center gap-2 text-sm font-semibold underline decoration-line underline-offset-4 transition-colors hover:text-forest"
            >
              See all work <ArrowIcon direction="up-right" />
            </Link>
          </div>

          <div className="grid gap-x-7 gap-y-10 pt-7 sm:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((project) => {
              const image = (
                <div className="relative aspect-[4/3] bg-[#edf1ea]">
                  <Image
                    src={project.image}
                    alt={project.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-contain p-5"
                  />
                </div>
              );

              return (
                <article key={project.title} className="text-left">
                  {project.external ? (
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} website (opens in a new tab)`}
                    >
                      {image}
                    </a>
                  ) : (
                    <Link href={project.href}>{image}</Link>
                  )}
                  <p className="mt-5 text-sm text-ink-soft">
                    {project.category}
                  </p>
                  <h3 className="mt-2 text-xl font-semibold tracking-tight">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-ink-soft">
                    {project.description}
                  </p>
                  {project.external ? (
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-2 text-sm font-semibold underline decoration-line underline-offset-4 hover:text-forest"
                    >
                      {project.action} <ArrowIcon direction="up-right" />
                    </a>
                  ) : (
                    <Link
                      href={project.href}
                      className="mt-4 inline-flex items-center gap-2 text-sm font-semibold underline decoration-line underline-offset-4 hover:text-forest"
                    >
                      {project.action} <ArrowIcon direction="up-right" />
                    </Link>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        <section className="shell border-t border-line py-14 sm:py-20">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div className="text-left">
              <p className="text-sm font-semibold text-forest">Services</p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
                What we build
              </h2>
            </div>
            <div className="grid gap-x-8 sm:grid-cols-2">
              {SERVICES.map(({ title, text }) => (
                <article
                  key={title}
                  className="border-t border-line py-5 text-left"
                >
                  <h3 className="text-lg font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-ink-soft">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="shell border-t border-line py-14 sm:py-20">
          <div className="text-left">
            <p className="text-sm font-semibold text-forest">How we work</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
              A clear process from start to launch
            </h2>
          </div>
          <ol className="mt-8 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map(([number, title, description]) => (
              <li
                key={number}
                className="border-t border-line py-5 text-left"
              >
                <p className="text-sm font-medium text-ink-soft">{number}</p>
                <h3 className="mt-4 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-ink-soft">
                  {description}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section className="shell pb-14 sm:pb-20">
          <div className="flex flex-col gap-6 border-y border-line py-8 text-left sm:flex-row sm:items-center sm:justify-between sm:py-10">
            <div>
              <p className="text-sm font-semibold text-forest">
                Start a conversation
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
                Tell us what you need to build.
              </h2>
            </div>
            <Link href="/contact" className="btn btn-dark w-fit shrink-0">
              Contact Quexlab
              <ArrowIcon direction="up-right" />
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
