"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useTranslations } from "next-intl";

const PARTNERS = [
  { id: 0, image: "/raditya.avif" },
  { id: 1, image: "/fathir.avif" },
  { id: 2, image: "/fang.avif" },
];

export default function Partner() {
  const t = useTranslations("partners");

  return (
    <section className="w-full bg-[#08080a] px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 max-w-2xl">
          <p className="text-sm font-medium text-[#4fe3b5]">{t("label")}</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-[#f4f3ef] md:text-5xl">
            {t("title")}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {PARTNERS.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="group flex flex-col"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111115]">
                <Image
                  src={item.image}
                  alt={t(`list.${index}.name`)}
                  fill
                  sizes="(max-width: 768px) 100vw, 360px"
                  className="object-cover object-center grayscale transition-all duration-500 ease-out group-hover:scale-[1.03] group-hover:grayscale-0"
                />
              </div>

              <div className="mt-5">
                <h3 className="text-lg font-semibold tracking-[-0.01em] text-[#f4f3ef]">
                  {t(`list.${index}.name`)}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#4fe3b5]">
                  {t(`list.${index}.role`)}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-[#96969f]">
                  {t(`list.${index}.desc`)}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
