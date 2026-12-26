"use client";

import Image from "next/image";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  Cpu,
  FolderGit2,
  Gamepad2,
  Layers,
  ShieldCheck,
} from "lucide-react";
import { useTranslations } from "next-intl";

export default function FlagshipShowcase() {
  const t = useTranslations("flagship");
  const waLink = "https://wa.me/6285122908813";

  const aethraHighlights = [
    t("aethra.highlights.0"),
    t("aethra.highlights.1"),
    t("aethra.highlights.2"),
    t("aethra.highlights.3"),
  ];

  const gameHighlights = [
    t("game.highlights.0"),
    t("game.highlights.1"),
    t("game.highlights.2"),
  ];

  return (
    <section
      id="products"
      className="w-full border-t border-white/[0.08] bg-[#09090c] px-6 py-24 md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 max-w-2xl">
          <p className="text-sm font-medium text-[#4fe3b5]">{t("label")}</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-[#f4f3ef] md:text-5xl">
            {t("title")}
          </h2>
        </div>

        {/* Flagship 1: Aethra */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="overflow-hidden rounded-3xl border border-white/[0.1] bg-[#0e0e12]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left copy */}
            <div className="flex flex-col justify-between p-8 md:p-12 lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl border border-white/[0.1] bg-[#121214] shadow-[0_8px_30px_rgba(0,0,0,0.45)]">
                    <Image
                      src="/aethra.svg"
                      alt="Aethra logo"
                      width={56}
                      height={56}
                      className="h-full w-full"
                    />
                  </div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#4fe3b5]/25 bg-[#4fe3b5]/[0.06] px-3 py-1 text-xs font-medium text-[#4fe3b5]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#4fe3b5]" />
                    <span>{t("aethra.status")}</span>
                  </div>
                </div>

                <h3 className="mt-8 text-3xl font-semibold tracking-[-0.03em] text-[#f4f3ef] md:text-4xl">
                  {t("aethra.name")}
                </h3>
                <p className="mt-2 text-base font-medium text-[#d4d4d8]">
                  {t("aethra.tagline")}
                </p>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#96969f] md:text-[15px]">
                  {t("aethra.description")}
                </p>

                <ul className="mt-8 grid grid-cols-1 gap-3 border-t border-white/[0.08] pt-6 sm:grid-cols-2">
                  {aethraHighlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-sm text-[#c4c4cc]"
                    >
                      <span className="h-1 w-1 shrink-0 rounded-full bg-[#4fe3b5]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-10">
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#f4f3ef] px-6 py-3 text-sm font-medium text-[#08080a] transition-colors hover:bg-[#4fe3b5]"
                >
                  {t("aethra.cta")}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Right visual architecture preview (pure HTML/CSS, 0 WebGL) */}
            <div className="relative flex flex-col justify-center border-t border-white/[0.08] bg-[radial-gradient(ellipse_at_top_right,rgba(79,227,181,0.08),transparent_65%)] p-8 md:p-10 lg:col-span-5 lg:border-l lg:border-t-0">
              <div className="rounded-2xl border border-white/[0.09] bg-[#09090b] p-5 shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-3.5">
                  <div className="flex items-center gap-2.5">
                    <Image
                      src="/aethra.svg"
                      alt=""
                      width={20}
                      height={20}
                      className="rounded-md"
                    />
                    <span className="text-xs font-medium text-[#f4f3ef]">
                      Aethra Workspace
                    </span>
                  </div>
                  <span className="text-[11px] text-[#96969f]">
                    {t("aethra.previewLabel")}
                  </span>
                </div>

                <div className="mt-4 space-y-2.5">
                  <div className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-white/[0.025] px-4 py-3">
                    <div className="flex items-center gap-3">
                      <Cpu className="h-4 w-4 text-[#4fe3b5]" />
                      <div>
                        <p className="text-xs font-medium text-[#f4f3ef]">
                          MCP Server Bridge
                        </p>
                        <p className="text-[11px] text-[#82828c]">
                          VS Code & Roblox Studio
                        </p>
                      </div>
                    </div>
                    <span className="h-1.5 w-1.5 rounded-full bg-[#4fe3b5]" />
                  </div>

                  <div className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-white/[0.025] px-4 py-3">
                    <div className="flex items-center gap-3">
                      <ShieldCheck className="h-4 w-4 text-[#d4d4d8]" />
                      <div>
                        <p className="text-xs font-medium text-[#f4f3ef]">
                          Two-Gate Guard
                        </p>
                        <p className="text-[11px] text-[#82828c]">
                          Permission & undo snapshots
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-white/[0.025] px-4 py-3">
                    <div className="flex items-center gap-3">
                      <Layers className="h-4 w-4 text-[#d4d4d8]" />
                      <div>
                        <p className="text-xs font-medium text-[#f4f3ef]">
                          Skills & Rules Stack
                        </p>
                        <p className="text-[11px] text-[#82828c]">
                          Scoped context per workspace
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-white/[0.025] px-4 py-3">
                    <div className="flex items-center gap-3">
                      <FolderGit2 className="h-4 w-4 text-[#d4d4d8]" />
                      <div>
                        <p className="text-xs font-medium text-[#f4f3ef]">
                          Patch & Ledger Audit
                        </p>
                        <p className="text-[11px] text-[#82828c]">
                          Search/replace diff tracking
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Flagship 2: Game Dev Lab + Founder Direction */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.06 }}
            className="flex flex-col justify-between rounded-3xl border border-white/[0.1] bg-[#0e0e12] p-8 md:p-10 lg:col-span-7"
          >
            <div>
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/[0.1] bg-[#141418] text-[#f4f3ef]">
                  <Gamepad2 className="h-5 w-5" />
                </div>
                <span className="rounded-full border border-white/[0.12] px-3 py-1 text-xs text-[#b4b4bc]">
                  {t("game.status")}
                </span>
              </div>

              <h3 className="mt-6 text-2xl font-semibold tracking-[-0.025em] text-[#f4f3ef] md:text-3xl">
                {t("game.name")}
              </h3>
              <p className="mt-1.5 text-sm font-medium text-[#d4d4d8]">
                {t("game.tagline")}
              </p>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#96969f]">
                {t("game.description")}
              </p>

              <ul className="mt-6 space-y-2 border-t border-white/[0.08] pt-5">
                {gameHighlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-sm text-[#c4c4cc]"
                  >
                    <span className="h-1 w-1 shrink-0 rounded-full bg-white/50" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.14] px-5 py-2.5 text-sm font-medium text-[#f4f3ef] transition-colors hover:border-[#4fe3b5]/60 hover:text-[#4fe3b5]"
              >
                {t("game.cta")}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>

          {/* Founder Direction Note */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="flex flex-col justify-between rounded-3xl border border-white/[0.1] bg-[linear-gradient(180deg,#111116_0%,#0c0c10_100%)] p-8 md:p-10 lg:col-span-5"
          >
            <div>
              <p className="text-xs font-medium text-[#4fe3b5]">
                {t("direction.label")}
              </p>
              <p className="mt-6 text-xl font-medium leading-[1.45] tracking-[-0.02em] text-[#f4f3ef] md:text-[22px]">
                “{t("direction.quote")}”
              </p>
            </div>
            <p className="mt-10 border-t border-white/[0.08] pt-5 text-sm text-[#96969f]">
              {t("direction.attribution")}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
