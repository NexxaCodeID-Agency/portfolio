"use client";

import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";

const SOCIAL_LINKS = [
  { name: "WhatsApp", href: "https://wa.me/6285122908813" },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/nexxacode-id-4064873a2/",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/nexxacodeid?igsh=MTRtdnJ4bXAxaWtodw==",
  },
  { name: "GitHub", href: "https://github.com/NexxaCodeID-Agency" },
];

export default function LetsTalk() {
  const t = useTranslations("contact");

  return (
    <footer
      id="contact"
      className="w-full border-t border-white/[0.08] bg-[#0b0b0e] px-6 pb-12 pt-24 text-[#f4f3ef] md:px-10 md:pt-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <p className="text-sm font-medium text-[#4fe3b5]">{t("label")}</p>
          <h2 className="mt-4 text-4xl font-semibold leading-[1.08] tracking-[-0.035em] md:text-6xl">
            {t("title")}
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#96969f]">
            {t("subtitle")}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-4">
          {SOCIAL_LINKS.map((item) => (
            <a
              key={item.name}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between bg-[#0b0b0e] px-6 py-5 text-sm font-medium text-[#f4f3ef] transition-colors hover:bg-[#121216] hover:text-[#4fe3b5]"
            >
              <span>{item.name}</span>
              <ArrowUpRight className="h-4 w-4 text-[#96969f] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#4fe3b5]" />
            </a>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-8 text-sm text-[#96969f] sm:flex-row sm:items-center">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-6">
            <span className="font-semibold tracking-tight text-[#f4f3ef]">
              NexxaCodeID
            </span>
            <a
              href="mailto:admin@nexxacodeid.site"
              className="transition-colors hover:text-[#f4f3ef]"
            >
              admin@nexxacodeid.site
            </a>
          </div>
          <p>© 2026 NexxaCodeID. Kediri, Indonesia.</p>
        </div>
      </div>
    </footer>
  );
}
