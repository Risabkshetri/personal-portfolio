import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { itemHref, isExternal } from "../lib/ventures";

// One shipped project as a framed card: full-colour screenshot in an inset
// frame, then logo, name, sector and outcome. Links to our own case study
// when there is one.
export default function ProjectCard({ item, sizes = "340px" }) {
  const href = itemHref(item);
  const external = isExternal(item);

  const inner = (
    <>
      <div className="p-2">
        <div className="relative aspect-[16/10] overflow-hidden rounded-[10px] border border-line bg-white">
          <Image
            src={item.screen}
            alt={item.alt}
            fill
            sizes={sizes}
            className="object-cover object-top transition-transform duration-700 ease-editorial group-hover:scale-[1.03]"
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col px-5 pb-5 pt-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full border border-line bg-white">
            <Image src={item.logo} alt="" width={56} height={56} className="h-5 w-5 object-contain" />
          </span>
          <span className="min-w-0 truncate text-[15px] font-medium">{item.name}</span>
          <span className="ml-auto inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line px-2.5 py-1 text-[11px] text-black-100/70">
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                item.status === "Live" || item.status === "Shipped" ? "bg-emerald-500" : "bg-amber-500"
              }`}
            />
            {item.status}
          </span>
        </div>

        <p className="mt-4 font-serif text-[22px] leading-[1.15]">{item.outcome}</p>

        <div className="mt-auto pt-6">
        <div className="flex items-center justify-between border-t border-line pt-4">
          <span className="meta text-secondary">{item.sector}</span>
          <span className="meta inline-flex items-center gap-1 text-black-100">
            {item.cta ?? "Case study"}
            {external ? (
              <ArrowUpRight size={13} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            ) : (
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            )}
          </span>
        </div>
        </div>
      </div>
    </>
  );

  const cls =
    "group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white/70 transition-[border-color,box-shadow,transform] duration-500 ease-editorial hover:-translate-y-1 hover:border-line-strong hover:shadow-[0_18px_40px_-24px_rgba(23,23,23,0.35)]";

  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
