"use client";

import { ReactLenis } from "lenis/react";
import { motion } from "framer-motion";
import React, { forwardRef } from "react";

import { cn } from "@/lib/utils";

export interface ScrollCardData {
  id: string;
  title: string;
  description: string;
  label?: string;
  color?: string;
  rotation?: string;
}

interface ScrollCardProps extends React.HTMLAttributes<HTMLElement> {
  cards: ScrollCardData[];
  eyebrow: string;
  heading: React.ReactNode;
  description?: string;
  sideTitle?: React.ReactNode;
  useLenis?: boolean;
}

function PrincipleCard({
  card,
  index,
  className,
}: {
  card: ScrollCardData;
  index: number;
  className?: string;
}) {
  return (
    <motion.article
      className={cn(
        "group relative w-full overflow-hidden rounded-2xl border border-white/10 bg-[#080d1a]/95 p-7 shadow-2xl backdrop-blur transition-colors hover:bg-[#0b1222] md:p-8",
        card.rotation,
        className
      )}
      style={{ backgroundColor: card.color }}
      initial={{ opacity: 0, y: 72, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.35 }}
      transition={{
        duration: 0.8,
        delay: Math.min(index * 0.05, 0.2),
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div className="absolute right-0 top-0 size-36 translate-x-12 -translate-y-12 rounded-full bg-[#7dd3fc]/0 blur-3xl transition-colors duration-300 group-hover:bg-[#7dd3fc]/12" />
      <div className="relative flex min-h-[270px] flex-col">
        <div className="mb-7 flex items-start justify-between gap-6">
          <span className="font-mono text-5xl font-black leading-none text-white/12 md:text-6xl">
            {card.label ?? String(index + 1).padStart(2, "0")}
          </span>
          <span className="mt-2 h-px flex-1 bg-gradient-to-r from-white/20 to-transparent" />
        </div>
        <h3 className="text-xl font-black uppercase leading-tight tracking-tight text-white md:text-2xl">
          {card.title}
        </h3>
        <p className="mt-5 text-sm font-medium leading-relaxed text-white/64 md:text-base">
          {card.description}
        </p>
      </div>
    </motion.article>
  );
}

const ScrollCard = forwardRef<HTMLElement, ScrollCardProps>(
  (
    {
      cards,
      eyebrow,
      heading,
      description,
      sideTitle,
      useLenis = false,
      className,
      ...props
    },
    ref
  ) => {
    const content = (
      <section
        ref={ref}
        className={cn("relative border-t border-white/10 bg-[#060914] text-white", className)}
        {...props}
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 opacity-15 bg-[linear-gradient(to_right,rgba(255,255,255,.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,.08)_1px,transparent_1px)] bg-[size:72px_72px]" />
          <div className="absolute left-1/2 top-0 size-[28rem] -translate-x-1/2 rounded-full bg-[#7dd3fc]/10 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-[1200px] px-6 py-24 md:px-12 lg:px-20">
          <div className="relative">
            <div className="space-y-8 md:space-y-10">
              {cards.map((card, index) => (
                <PrincipleCard
                  key={card.id}
                  card={card}
                  index={index}
                  className="mx-auto max-w-[46rem]"
                />
              ))}
            </div>
          </div>

          {sideTitle ? (
            <div className="pointer-events-none absolute right-6 top-24 hidden h-screen place-content-center text-right text-4xl font-black uppercase tracking-tight text-white/5 xl:grid">
              {sideTitle}
            </div>
          ) : null}
        </div>
      </section>
    );

    if (!useLenis) return content;

    return <ReactLenis root>{content}</ReactLenis>;
  }
);

ScrollCard.displayName = "ScrollCard";

export default ScrollCard;
