interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  theme = "light",
}: SectionHeadingProps) {
  const isCentered = align === "center";
  const isDark = theme === "dark";

  return (
    <div className={isCentered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <div
        className={`mb-3.5 inline-flex items-center gap-3 ${
          isCentered ? "justify-center" : ""
        }`}
      >
        <span
          aria-hidden="true"
          className="h-[1.5px] w-8 bg-gradient-to-r from-caramel to-caramel/35"
        />
        <span
          className={`text-[11px] font-semibold uppercase tracking-[0.24em] ${
            isDark ? "text-caramel" : "text-coffee"
          }`}
        >
          {eyebrow}
        </span>
      </div>
      <h2
        className={`text-balance font-serif text-3xl font-semibold leading-[1.15] tracking-[-0.02em] sm:text-4xl lg:text-[2.7rem] ${
          isDark ? "text-white" : "text-espresso"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-[15.5px] leading-[1.7] sm:text-[17px] ${
            isDark ? "text-cream/80" : "text-charcoal/80"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
