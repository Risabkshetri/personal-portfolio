import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, GraduationCap } from "lucide-react";
import { site, personLd, websiteLd } from "../lib/site";
import { ventures } from "../lib/ventures";
import { getAllPosts } from "../lib/content";
import JsonLd from "../components/JsonLd";
import BookCall from "../components/BookCall";
import ProjectCard from "../components/ProjectCard";

// Who I am, what I've built, what I'm building. Everything else lives on its
// own page (About, Now, Contact) and is only linked from here.

const proof = [
  {
    label: "Government",
    value: "Integrated with India's National Career Service",
    logo: { src: "/press/ncs.png", alt: "National Career Service", w: 165, h: 112 },
    href: "/deployments/ncs-job-matching-engine",
  },
  {
    label: "Pilots",
    value: "2 universities, 1,500+ students",
    icon: GraduationCap,
    href: "/deployments/zobique-career-platform",
  },
  {
    label: "Press",
    value: "India Today",
    href: site.indiaToday,
    external: true,
    logo: { src: "/press/india-today.png", alt: "India Today", w: 179, h: 79 },
  },
  {
    label: "Press",
    value: "The Student Entrepreneur",
    logo: { src: "/press/student-entrepreneur.png", alt: "The Student Entrepreneur", w: 899, h: 376 },
    href: "https://thestudententrepreneur.org/blog/?p=12090",
    external: true,
  },
];

const pad = (n) => String(n).padStart(2, "0");

function formatDate(d) {
  return new Date(d).toLocaleDateString("en-GB", { month: "short", year: "numeric" });
}

function SectionHead({ index, title, href, cta }) {
  return (
    <div className="flex items-end justify-between gap-6 border-b border-black-100 pb-5">
      <div className="flex items-baseline gap-4">
        <span className="meta text-secondary">{index}</span>
        <h2 className="font-serif text-[40px] leading-none tracking-[-0.015em] sm:text-[56px]">
          {title}
        </h2>
      </div>
      {href && (
        <Link href={href} className="meta link-draw shrink-0 pb-1">
          {cta} →
        </Link>
      )}
    </div>
  );
}

const ext = { target: "_blank", rel: "noopener noreferrer" };

// The projects shipped under one venture, nested under its timeline row.
function ProjectStrip({ items }) {
  return (
    <div className="border-b border-line pb-10 pt-2 md:pl-[calc(3rem+9rem+4rem+0.75rem)]">
      <ul className="-mx-[var(--gutter)] flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-5 overflow-x-auto px-[var(--gutter)] pb-6 pt-2 [scrollbar-width:thin] md:mx-0 md:scroll-px-0 md:px-0">
        {items.map((item) => (
          <li key={item.name} className="w-[80vw] shrink-0 snap-start sm:w-[360px]">
            <ProjectCard item={item} sizes="(min-width: 640px) 360px, 80vw" />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function HomePage() {
  const posts = getAllPosts()
    .filter((p) => !p.frontmatter.draft)
    .slice(0, 4);

  return (
    <div className="px-[var(--gutter)]">
      <JsonLd data={websiteLd} />
      <JsonLd data={personLd} />

      {/* Hero */}
      <section className="flex min-h-[calc(100svh-72px)] flex-col justify-between pb-10 pt-12 sm:pt-20">
        <div className="meta fade-up flex flex-wrap items-center justify-between gap-3 text-secondary" style={{ "--d": "0ms" }}>
          <span>Rishab Chhetri — Founder, Zobique</span>
          <span>AI systems · Automation · Products</span>
        </div>

        <h1 className="my-14 font-serif text-[46px] leading-[0.95] tracking-[-0.025em] xs:text-[60px] sm:text-[88px] lg:text-[124px]">
          {["I turn complex", "business problems", "into technology", "that gets deployed."].map((line, i) => (
            <span key={line} className="line-mask">
              <span style={{ "--i": i }}>
                {i === 3 ? (
                  <>
                    that gets <em className="text-secondary">deployed.</em>
                  </>
                ) : (
                  line
                )}
              </span>
            </span>
          ))}
        </h1>

        <div className="fade-up grid gap-10 border-t border-line pt-8 md:grid-cols-[auto_1fr_auto] md:items-end" style={{ "--d": "650ms" }}>
          <Image
            src="/rishab-hero.jpg"
            alt="Rishab Chhetri"
            width={400}
            height={400}
            priority
            sizes="112px"
            className="h-28 w-28 object-cover object-[50%_25%] grayscale transition-[filter] duration-700 hover:grayscale-0"
          />
          <p className="max-w-xl text-[17px] leading-[1.6] text-black-100/80 sm:text-[19px]">
            I work with founders and businesses to build AI systems, automation
            and digital products, from India&rsquo;s National Career Service to
            agents running in production, so the technology{" "}
            <em className="font-serif text-[1.15em] leading-[0] text-black-100">works beyond the demo</em>.
          </p>
          <div className="flex flex-wrap gap-3">
            <BookCall className="group inline-flex items-center gap-2 rounded-full bg-black-100 px-6 py-3.5 text-[15px] text-white-100 transition-colors hover:bg-black-200">
              Book a call
              <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </BookCall>
            <Link
              href="/deployments"
              className="inline-flex items-center rounded-full border border-black-100 px-6 py-3.5 text-[15px] transition-colors hover:bg-black-100 hover:text-white-100"
            >
              See the work
            </Link>
          </div>
        </div>
      </section>

      {/* Proof strip */}
      <section className="grid grid-cols-2 border-y border-line lg:grid-cols-4">
        {proof.map((p, i) => (
          <a
            key={p.value}
            href={p.href}
            {...(p.external ? ext : {})}
            className={`group flex flex-col justify-between gap-6 border-line p-5 transition-colors duration-500 hover:bg-paper sm:p-6 ${
              i % 2 ? "border-l" : ""
            } ${i >= 2 ? "border-t lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}
          >
            <span className="flex items-start justify-between gap-3">
              <span className="flex h-14 items-center">
                {p.logo ? (
                  <Image
                    src={p.logo.src}
                    alt={p.logo.alt}
                    width={p.logo.w}
                    height={p.logo.h}
                    className="h-full w-auto max-w-[160px] object-contain"
                  />
                ) : (
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-line-strong bg-white">
                    <p.icon size={22} strokeWidth={1.5} />
                  </span>
                )}
              </span>
              <ArrowUpRight size={14} className="mt-1 shrink-0 text-secondary transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
            <span>
              <span className="meta block text-secondary">{p.label}</span>
              <span className="mt-2 block font-serif text-[22px] leading-[1.1] sm:text-[26px]">{p.value}</span>
            </span>
          </a>
        ))}
      </section>

      {/* Ventures timeline */}
      <section className="mt-32 sm:mt-44">
        <SectionHead index="01" title="Ventures" href="/deployments" cta="All deployments" />
        <ol>
          {ventures.map((v, i) => (
            <li key={v.key}>
              <a
                href={v.href}
                {...ext}
                className={`group grid grid-cols-[2.25rem_1fr] gap-x-4 gap-y-3 py-7 ${v.items?.length ? "" : "border-b border-line"} transition-colors duration-500 hover:bg-paper/60 md:grid-cols-[3rem_9rem_minmax(0,1.1fr)_minmax(0,1.4fr)_13rem] md:items-baseline md:gap-x-8 md:px-3`}
              >
                <span className="meta text-secondary">{pad(i + 1)}</span>
                <span className="meta text-secondary md:order-none">{v.period}</span>
                <span className="col-start-2 md:col-start-auto">
                  <span className="flex items-center gap-3 transition-transform duration-500 ease-editorial group-hover:translate-x-1.5">
                    {v.logo ? (
                      <Image
                        src={v.logo}
                        alt=""
                        width={64}
                        height={64}
                        unoptimized={v.logo.endsWith(".svg")}
                        className="h-8 w-8 shrink-0 rounded-full object-contain"
                      />
                    ) : (
                      <span className="meta flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line-strong text-[9px]">
                        {v.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}
                      </span>
                    )}
                    <span className="font-serif text-[30px] leading-none tracking-[-0.01em] sm:text-[36px]">
                      {v.name}
                    </span>
                  </span>
                  <span className="meta mt-2 block max-w-xs pl-11 leading-[1.5] text-secondary">{v.role}</span>
                </span>
                <span className="col-start-2 max-w-md text-[15px] leading-[1.6] text-black-100/70 md:col-start-auto">
                  {v.line}
                </span>
                <span className="meta col-start-2 inline-flex items-center gap-1.5 md:col-start-auto md:justify-end">
                  <span className="link-draw">{v.host}</span>
                  <ArrowUpRight size={13} />
                </span>
              </a>
              {v.items?.length > 0 && <ProjectStrip items={v.items} />}
            </li>
          ))}
        </ol>
      </section>

      {/* Writing */}
      <section className="mb-32 mt-32 sm:mb-44 sm:mt-44">
        <SectionHead index="02" title="Writing" href="/writing" cta="All writing" />
        <ul>
          {posts.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/writing/${p.slug}`}
                className="group grid gap-2 border-b border-line py-6 md:grid-cols-[9rem_1fr_auto] md:items-baseline md:gap-8"
              >
                <span className="meta text-secondary">{formatDate(p.frontmatter.date)}</span>
                <span className="font-serif text-[24px] leading-[1.15] transition-transform duration-500 ease-editorial group-hover:translate-x-1.5 sm:text-[28px]">
                  {p.frontmatter.title}
                </span>
                <span className="meta hidden text-secondary md:block">{p.readingTime}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
