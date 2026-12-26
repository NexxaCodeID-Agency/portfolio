"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/lib/navigation";
import type { Product } from "@/constans/work";

type WorkCardProps = {
  items?: Product[];
  $items?: Product[];
};

export const WorkCard = ({ items: propItems, $items }: WorkCardProps) => {
  const items = propItems ?? $items ?? [];
  const t = useTranslations("work");
  const projectT = useTranslations("project");

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#08080a] px-6 pb-24 pt-16 md:px-10 md:pb-32 md:pt-20">
      <div className="nexxa-grid-bg pointer-events-none absolute inset-x-0 top-0 h-[420px]" />

      <div className="relative mx-auto max-w-6xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] px-4 py-2 text-sm text-[#d4d4d8] transition-colors hover:border-[#4fe3b5]/60 hover:text-[#4fe3b5]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{t("btn")}</span>
        </Link>

        <div className="mt-10 border-b border-white/[0.08] pb-10">
          <p className="text-sm font-medium text-[#4fe3b5]">
            {projectT("label")}
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-[-0.035em] text-[#f4f3ef] md:text-6xl">
            {t("work")}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#96969f]">
            {projectT("text")}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2">
          {items.map((product, index) => (
            <motion.a
              key={`${product.title}-${index}`}
              href={product.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.24) }}
              className={`group flex flex-col ${index === 0 ? "md:col-span-2" : ""}`}
            >
              <div
                className={`relative w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111115] transition-colors duration-300 group-hover:border-white/[0.22] ${
                  index === 0 ? "aspect-[16/9] md:aspect-[21/9]" : "aspect-[16/10]"
                }`}
              >
                <Image
                  src={product.thumbnail[0] ?? "/aikocare.png"}
                  alt={product.title}
                  fill
                  priority={index === 0}
                  sizes={
                    index === 0
                      ? "(max-width: 768px) 100vw, 1152px"
                      : "(max-width: 768px) 100vw, 560px"
                  }
                  className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                />
              </div>

              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-xl font-semibold tracking-[-0.02em] text-[#f4f3ef] transition-colors group-hover:text-[#4fe3b5]">
                    {product.title}
                  </h2>
                  <p className="mt-1.5 text-sm text-[#96969f]">
                    {product.location || "Indonesia"}
                    {product.dev ? ` · ${product.dev}` : ""}
                  </p>
                </div>
                <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-[#96969f] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#4fe3b5]" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};
