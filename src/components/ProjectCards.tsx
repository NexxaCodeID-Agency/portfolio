"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@/lib/navigation";
import { useTranslations } from "next-intl";

const PROJECTS = [
  {
    title: "KediriKita",
    link: "https://www.kedirikita.id/",
    thumbnail: "/KediriKita.png",
    tag: "Destination Portal",
    desc: "Portal digital interaktif berisi data daerah, peta eksplorasi, dan tur virtual 360° Kediri dengan dukungan multi-bahasa.",
  },
  {
    title: "AikoCare",
    link: "https://aikocare.vercel.app/",
    thumbnail: "/aikocare.png",
    tag: "Healthcare",
    desc: "Platform layanan kesehatan modern dengan alur navigasi jernih dan pengalaman mobile-first.",
  },
  {
    title: "Nocturn",
    link: "https://nocturn-pro.vercel.app/",
    thumbnail: "/nocturn.png",
    tag: "Web Application",
    desc: "Pemutar musik berbasis browser yang dirancang cepat, imersif, dan tanpa instalasi tambahan.",
  },
  {
    title: "YayasanNivara",
    link: "https://yayasan-nivara-indonesia.vercel.app/",
    thumbnail: "/yayasannivara.png",
    tag: "Non-Profit",
    desc: "Kehadiran digital yayasan nirlaba Indonesia dengan struktur informasi jelas dan aksesibilitas tinggi.",
  },
  {
    title: "ThunderAi",
    link: "https://chat-ai-sigma.vercel.app/",
    thumbnail: "/thunderAi.png",
    tag: "AI Interface · Demo",
    desc: "Antarmuka percakapan berbasis AI untuk demonstrasi interaksi cepat di browser.",
  },
];

export default function ProjectCards() {
  const t = useTranslations("project");

  return (
    <section id="work" className="w-full px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 flex flex-col gap-6 border-b border-white/[0.08] pb-10 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#4fe3b5]">{t("label")}</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-[#f4f3ef] md:text-5xl">
              {t("title")}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#96969f]">
              {t("text")}
            </p>
          </div>

          <Link
            href="/work"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-white/[0.14] px-5 py-2.5 text-sm font-medium text-[#f4f3ef] transition-colors hover:border-[#4fe3b5]/60 hover:text-[#4fe3b5]"
          >
            {t("btn")}
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2">
          {PROJECTS.map((project, index) => (
            <motion.a
              key={project.title}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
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
                  src={project.thumbnail}
                  alt={project.title}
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
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="text-xl font-semibold tracking-[-0.02em] text-[#f4f3ef] transition-colors group-hover:text-[#4fe3b5]">
                      {project.title}
                    </h3>
                    <span className="text-xs text-[#96969f]">{project.tag}</span>
                  </div>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#96969f]">
                    {project.desc}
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
}
