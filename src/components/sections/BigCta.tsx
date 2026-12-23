"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLang } from "@/lib/i18n";

// Giant closing call-to-action used at the bottom of inner pages
export function BigCta({
  eyebrow = "Next phase",
  title = "Let's talk",
  href = "/contact",
}: {
  eyebrow?: string;
  title?: string;
  href?: string;
}) {
  const { t } = useLang();
  return (
    <section className="pb-10">
      <Link href={href} className="group block border-t border-white/10 pt-16">
        <p className="mb-6 text-xl font-medium tracking-tight text-white/70 md:text-2xl">{t(eyebrow)}</p>
        <div className="flex items-end justify-between gap-6">
          <span className="text-[13vw] md:text-[9vw] font-black uppercase leading-[0.85] tracking-tighter transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-4">
            {t(title)}
          </span>
          <span className="magnetic mb-[2vw] flex h-16 w-16 md:h-28 md:w-28 shrink-0 items-center justify-center rounded-full border border-white/30 transition-colors duration-500 group-hover:border-umber-300 group-hover:bg-umber-300 group-hover:text-black">
            <ArrowUpRight className="h-6 w-6 md:h-10 md:w-10 transition-transform duration-500 group-hover:rotate-45" />
          </span>
        </div>
      </Link>
    </section>
  );
}

// Plain heading above each section
export function SectionLabel({ children }: { children: React.ReactNode }) {
  const { t } = useLang();
  return (
    <p className="mb-8 text-xl font-medium tracking-tight text-white/70 md:mb-10 md:text-2xl">
      {typeof children === "string" ? t(children) : children}
    </p>
  );
}
