import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { NavbarDemo } from "@/components/rezable-navbar";
import ScrollProgress from "@/components/ScrollProgress";
import FlagshipShowcase from "@/components/FlagshipShowcase";
import Text from "@/components/text";
import ProjectCards from "@/components/ProjectCards";
import Services from "@/components/services";
import LetsTalk from "@/components/letsTalk";

const STACK = [
  { name: "Aethra", src: "/aethra.svg", invert: false },
  { name: "Next.js", src: "/next.svg", invert: true },
  { name: "React", src: "/react.avif", invert: false },
  { name: "Laravel", src: "/laravel.avif", invert: false },
  { name: "Vercel", src: "/vercel.svg", invert: true },
];

export default function Home() {
  const t = useTranslations("home");
  const navT = useTranslations("navbar");

  return (
    <div id="home" className="min-h-screen bg-[#08080a] text-[#f4f3ef]">
      <ScrollProgress />
      <NavbarDemo />

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden px-6 pb-24 pt-24 md:px-10 md:pb-32 md:pt-36">
          <div className="nexxa-grid-bg pointer-events-none absolute inset-0" />
          <div className="pointer-events-none absolute left-1/2 top-0 h-[440px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(79,227,181,0.12),transparent_68%)]" />

          <div className="relative mx-auto max-w-6xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.03] px-3.5 py-1.5 text-xs text-[#b4b4bc]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#4fe3b5]" />
              <span>{navT("avilable")}</span>
            </div>

            <h1 className="mt-8 max-w-4xl text-4xl font-semibold leading-[1.04] tracking-[-0.04em] text-[#f4f3ef] sm:text-6xl lg:text-7xl">
              {t("subtitle1")}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#96969f] md:text-lg">
              {t("subtitle2")}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#products"
                className="inline-flex items-center gap-2 rounded-full bg-[#f4f3ef] px-6 py-3 text-sm font-medium text-[#08080a] transition-colors hover:bg-[#4fe3b5]"
              >
                {t("ctaPrimary")}
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.14] px-6 py-3 text-sm font-medium text-[#f4f3ef] transition-colors hover:border-white/[0.3]"
              >
                {t("ctaSecondary")}
              </a>
            </div>

            <div className="mt-20 flex flex-wrap items-center gap-x-8 gap-y-5 border-t border-white/[0.08] pt-8">
              {STACK.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center gap-2.5 text-sm text-[#96969f]"
                >
                  <Image
                    src={item.src}
                    alt={item.name}
                    width={18}
                    height={18}
                    className={`h-[18px] w-[18px] rounded-[4px] object-contain opacity-85 ${
                      item.invert ? "invert" : ""
                    }`}
                  />
                  <span>{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Flagship: Aethra + Game Lab + Founder Note */}
        <FlagshipShowcase />

        {/* Selected Web Archive */}
        <ProjectCards />

        {/* Focus & Collaboration */}
        <Services />

        {/* Technical Foundation */}
        <section id="about" className="w-full px-6 py-24 md:px-10 md:py-32">
          <div className="mx-auto max-w-6xl">
            <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="max-w-xl">
                <p className="text-sm font-medium text-[#4fe3b5]">
                  {t("about")}
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-[#f4f3ef] md:text-5xl">
                  {t("rotatedText2")} {t("rotatedText3")}
                </h2>
              </div>
              <div className="flex items-baseline gap-2.5">
                <span className="text-5xl font-semibold tracking-[-0.04em] text-[#f4f3ef] md:text-6xl">
                  7+
                </span>
                <span className="text-sm text-[#96969f]">
                  {t("rotatedText1")}
                </span>
              </div>
            </div>

            <Text />
          </div>
        </section>
      </main>

      {/* Contact & Footer */}
      <LetsTalk />
    </div>
  );
}
