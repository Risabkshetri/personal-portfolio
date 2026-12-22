// Shared typographic scale. Large light serif headlines, mono meta labels,
// hairline rules; spacing follows the clamp()-based gutter in globals.css.

export const styles = {
  paddingX: "px-[var(--gutter)]",
  paddingY: "sm:py-16 py-6",
  padding: "px-[var(--gutter)] sm:py-16 py-10",

  heroHeadText:
    "font-serif text-black-100 text-[48px] xs:text-[60px] sm:text-[84px] lg:text-[112px] leading-[0.95] tracking-[-0.02em]",
  heroSubText:
    "text-black-100/75 text-[17px] sm:text-[19px] leading-[1.6]",

  sectionHeadText:
    "text-black-100 font-serif text-[40px] xs:text-[48px] sm:text-[60px] md:text-[72px] leading-[1] tracking-[-0.015em]",
  sectionSubText: "meta text-secondary",

  container: "mx-auto max-w-6xl px-[var(--gutter)]",
};
