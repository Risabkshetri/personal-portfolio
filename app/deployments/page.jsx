import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { styles } from "../../lib/styles";
import { site } from "../../lib/site";
import { ventures, itemHref, isExternal } from "../../lib/ventures";
import PageHeader from "../../components/PageHeader";
import Breadcrumbs from "../../components/Breadcrumbs";

const title = "Deployments";
const description =
  "Every system shipped across Zobique, the National Career Service deployment, Zobique Labs client work and DoctorRating: what it is, what it achieved, and where to verify it.";

export const metadata = {
  title,
  description,
  alternates: { canonical: "/deployments" },
  openGraph: {
    type: "website",
    title: `${title} · ${site.name}`,
    description,
    url: `${site.url}/deployments`,
  },
};

const pad = (n) => String(n).padStart(2, "0");

function Row({ item, venture, index }) {
  const href = itemHref(item);
  const external = isExternal(item);
  const cls =
    "group grid grid-cols-[2rem_1fr] items-start gap-x-4 gap-y-4 border-b border-line py-7 transition-colors duration-500 hover:bg-paper/60 md:grid-cols-[2.5rem_11rem_minmax(0,1fr)_minmax(0,1.2fr)_9rem] md:gap-x-8 md:px-3";

  const inner = (
    <>
      <span className="meta pt-1 text-secondary">{pad(index)}</span>

      <div className="relative col-start-2 aspect-[16/10] w-full max-w-[18rem] overflow-hidden bg-paper md:col-start-auto">
        {item.screen ? (
          <Image
            src={item.screen}
            alt={item.alt}
            fill
            sizes="(min-width: 768px) 176px, 80vw"
            className="object-cover object-top grayscale transition-[filter] duration-700 group-hover:grayscale-0"
          />
        ) : (
          <span className="meta absolute inset-0 flex items-center justify-center text-secondary">
            Case study
          </span>
        )}
      </div>

      <div className="col-start-2 md:col-start-auto">
        <div className="flex items-center gap-2.5">
          {item.logo && (
            <span className="flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-full border border-line bg-white">
              <Image
                src={item.logo}
                alt=""
                width={56}
                height={56}
                unoptimized={item.logo.endsWith(".svg")}
                className="h-5 w-5 object-contain"
              />
            </span>
          )}
          <h2 className="font-serif text-[28px] leading-[1.05] tracking-[-0.01em] transition-transform duration-500 ease-editorial group-hover:translate-x-1 sm:text-[32px]">
            {item.name}
          </h2>
        </div>
        <p className="meta mt-3 text-secondary">
          {venture} · {item.sector}
        </p>
      </div>

      <p className="col-start-2 text-[15px] leading-[1.6] text-black-100/75 md:col-start-auto">
        {item.outcome}
      </p>

      <span className="meta col-start-2 flex flex-col gap-2 md:col-start-auto md:items-end md:text-right">
        <span className="text-secondary">{item.status}</span>
        <span className="inline-flex items-center gap-1 whitespace-nowrap">
          <span className="link-draw">
            {item.cta ?? "Case study"}
          </span>
          {external ? <ArrowUpRight size={12} /> : "→"}
        </span>
      </span>
    </>
  );

  return (
    <li>
      {external ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
          {inner}
        </a>
      ) : (
        <Link href={href} className={cls}>
          {inner}
        </Link>
      )}
    </li>
  );
}

export default function DeploymentsPage() {
  const rows = ventures.flatMap((v) => v.items.map((item) => ({ item, venture: v.name })));

  const all = rows;

  return (
    <div className={`${styles.container} py-16 sm:py-24`}>
      <Breadcrumbs items={[{ label: "Deployments", href: "/deployments" }]} />
      <PageHeader kicker={`${all.length} systems shipped`} title="Deployments">
        <p>
          Everything I&rsquo;ve built and shipped, across Zobique, the National
          Career Service deployment, Zobique Labs and DoctorRating. Each one links
          to a case study you can verify.
        </p>
      </PageHeader>

      <ol className="border-t border-black-100">
        {all.map(({ item, venture }, i) => (
          <Row key={item.slug ?? item.name} item={item} venture={venture} index={i + 1} />
        ))}
      </ol>
    </div>
  );
}
