"use client";

import { useTranslations } from "next-intl";

export default function Text() {
  const t = useTranslations("about");
  const keys = ["0", "1", "2", "3", "4", "5", "6", "7"] as const;

  return (
    <div className="grid grid-cols-1 gap-x-10 border-t border-white/[0.08] md:grid-cols-2">
      {keys.map((key) => (
        <div
          key={key}
          className="border-b border-white/[0.08] py-7 transition-colors hover:border-white/[0.2]"
        >
          <p className="text-[15px] leading-relaxed text-[#b4b4bc]">
            {t(`items.${key}`)}
          </p>
        </div>
      ))}
    </div>
  );
}
