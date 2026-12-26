"use client";

import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";

export default function Services() {
  const t = useTranslations("services");
  const waLink = "https://wa.me/6285122908813";

  return (
    <section
      id="services"
      className="w-full border-y border-white/[0.08] bg-[#0b0b0e] px-6 py-24 md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 max-w-2xl">
          <p className="text-sm font-medium text-[#4fe3b5]">{t("label")}</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-[#f4f3ef] md:text-5xl">
            {t("title")}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] md:grid-cols-3">
          {[0, 1, 2].map((index) => (
            <article
              key={index}
              className="flex h-full flex-col bg-[#0b0b0e] p-8 transition-colors duration-300 hover:bg-[#101014]"
            >
              <h3 className="text-xl font-semibold tracking-[-0.02em] text-[#f4f3ef]">
                {t(`list.${index}.title`)}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#b4b4bc]">
                {t(`list.${index}.description`)}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#82828c]">
                {t(`list.${index}.detail`)}
              </p>
              <p className="mt-8 border-t border-white/[0.08] pt-5 text-xs font-medium text-[#96969f]">
                {t(`list.${index}.meta`)}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl border border-white/[0.08] bg-[#0f0f12] p-8 md:flex-row md:items-center">
          <div className="max-w-xl">
            <h3 className="text-lg font-semibold tracking-[-0.01em] text-[#f4f3ef]">
              {t("cta.question")}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#96969f]">
              {t("cta.description")}
            </p>
          </div>
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#f4f3ef] px-6 py-3 text-sm font-medium text-[#08080a] transition-colors hover:bg-[#4fe3b5]"
          >
            {t("cta.button")}
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
