import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import BookCall from "./BookCall";
import { site } from "../lib/site";
import { LinkedInIcon, XIcon, GitHubIcon, TopmateIcon, RssIcon } from "./SocialIcons";

const contactRows = [
  { label: "Email", value: site.email, href: `mailto:${site.email}` },
  { label: "LinkedIn", value: "/in/rishab-chhetri", href: site.socials.linkedin, external: true },
  { label: "Based in", value: "Delhi, India" },
  { label: "Working", value: "With teams anywhere" },
];

const socialLinks = [
  { href: site.socials.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
  { href: site.socials.x, label: "X", Icon: XIcon },
  { href: site.socials.github, label: "GitHub", Icon: GitHubIcon },
  { href: site.socials.topmate, label: "Topmate", Icon: TopmateIcon },
  { href: "/feed.xml", label: "RSS feed", Icon: RssIcon },
];

const siteLinks = [
  { href: "/deployments", label: "Work" },
  { href: "/writing", label: "Writing" },
  { href: "/now", label: "Now" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="relative bg-graphite text-white-100">
      <div className="px-[var(--gutter)] pb-10 pt-24 sm:pt-32">
        {/* Call to action */}
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <h2 className="font-serif text-[52px] leading-[0.95] tracking-[-0.02em] sm:text-[84px] lg:text-[112px]">
            Have a process
            <br />
            <em className="text-white-100/60">worth automating?</em>
          </h2>
          <div>
            <p className="max-w-sm text-[16px] leading-[1.6] text-white-100/70">
              Tell me what you&rsquo;re trying to fix. I&rsquo;ll tell you how
              I&rsquo;d approach it, and whether AI is even the right tool.
            </p>
            <BookCall className="group mt-8 inline-flex items-center gap-3 rounded-full bg-white-100 px-6 py-3.5 text-[15px] text-black-100 transition-colors hover:bg-white">
              Book a call
              <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </BookCall>
          </div>
        </div>

        {/* Contact grid */}
        <dl className="mt-20 grid grid-cols-1 border-t border-white/15 sm:grid-cols-2 lg:grid-cols-4">
          {contactRows.map((r) => (
            <div key={r.label} className="border-b border-white/15 py-5 sm:pr-6 lg:border-b-0">
              <dt className="meta text-white-100/45">{r.label}</dt>
              <dd className="mt-2 text-[15px]">
                {r.href ? (
                  <a
                    href={r.href}
                    {...(r.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="link-draw"
                  >
                    {r.value}
                  </a>
                ) : (
                  r.value
                )}
              </dd>
            </div>
          ))}
        </dl>

        {/* Index + socials */}
        <div className="mt-16 flex flex-col gap-6 border-t border-white/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
            {siteLinks.map(({ href, label }) => (
              <Link key={href} href={href} className="meta text-white-100/60 hover:text-white-100">
                {label}
              </Link>
            ))}
          </nav>
          <div className="flex flex-wrap gap-2.5">
            {socialLinks.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                title={label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white-100/70 transition-colors duration-300 hover:border-white-100 hover:bg-white-100 hover:text-black-100"
              >
                <Icon className="h-[17px] w-[17px]" />
              </a>
            ))}
          </div>
        </div>

        {/* Oversized signature */}
        <div className="mt-16 flex flex-col gap-4">
          <p
            aria-hidden="true"
            className="whitespace-nowrap font-serif text-[18.5vw] leading-[0.85] tracking-[-0.04em] text-white-100/90"
          >
            Rishab Chhetri
          </p>
          <p className="meta shrink-0 pb-2 text-white-100/45">© {new Date().getFullYear()}</p>
        </div>
      </div>
    </footer>
  );
}
