"use client";

import Image from "next/image";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/lib/navigation";

export function NavbarDemo() {
  const t = useTranslations("navbar");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const navItems = [
    { name: t("products"), link: "#products" },
    { name: t("work"), link: "#work" },
    { name: t("services"), link: "#services" },
    { name: t("about"), link: "#about" },
    { name: t("contact"), link: "#contact" },
  ];

  const switchLocale = (nextLocale: "en" | "id") => {
    router.replace(pathname, { locale: nextLocale });
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/[0.07] bg-[#08080a]/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 md:px-10">
        <a href="#home" className="flex items-center gap-2.5">
          <Image
            src="/nexxa.avif"
            alt="NexxaCodeID"
            width={28}
            height={28}
            priority
            className="rounded-full"
          />
          <span className="text-sm font-semibold tracking-[-0.02em] text-[#f4f3ef]">
            NexxaCodeID
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <a
              key={item.link}
              href={item.link}
              className="text-sm text-[#96969f] transition-colors hover:text-[#f4f3ef]"
            >
              {item.name}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <div className="flex items-center rounded-full border border-white/[0.1] p-0.5 text-xs">
            <button
              type="button"
              onClick={() => switchLocale("id")}
              className={`rounded-full px-2.5 py-1 font-medium transition-colors ${
                locale === "id"
                  ? "bg-white/[0.12] text-[#f4f3ef]"
                  : "text-[#96969f] hover:text-[#f4f3ef]"
              }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => switchLocale("en")}
              className={`rounded-full px-2.5 py-1 font-medium transition-colors ${
                locale === "en"
                  ? "bg-white/[0.12] text-[#f4f3ef]"
                  : "text-[#96969f] hover:text-[#f4f3ef]"
              }`}
            >
              EN
            </button>
          </div>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-white/[0.1] p-2 text-[#f4f3ef] md:hidden"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/[0.07] bg-[#08080a] px-6 py-5 md:hidden">
          <nav className="flex flex-col gap-4">
            {navItems.map((item) => (
              <a
                key={item.link}
                href={item.link}
                onClick={() => setOpen(false)}
                className="text-base text-[#d4d4d8] transition-colors hover:text-[#4fe3b5]"
              >
                {item.name}
              </a>
            ))}
          </nav>
          <div className="mt-5 flex items-center gap-2 border-t border-white/[0.07] pt-4">
            <button
              type="button"
              onClick={() => switchLocale("id")}
              className={`rounded-full border px-3 py-1 text-xs font-medium ${
                locale === "id"
                  ? "border-white/25 bg-white/[0.1] text-[#f4f3ef]"
                  : "border-white/[0.08] text-[#96969f]"
              }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => switchLocale("en")}
              className={`rounded-full border px-3 py-1 text-xs font-medium ${
                locale === "en"
                  ? "border-white/25 bg-white/[0.1] text-[#f4f3ef]"
                  : "border-white/[0.08] text-[#96969f]"
              }`}
            >
              EN
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
