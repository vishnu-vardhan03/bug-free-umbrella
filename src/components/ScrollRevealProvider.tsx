"use client";

import { useEffect } from "react";

const revealSelector = [
  "[data-scroll-reveal]",
  "main section > div.relative.mx-auto",
  "main section > div.mx-auto",
  "main section article",
  "main section li",
].join(",");

function shouldReveal(element: Element) {
  if (!(element instanceof HTMLElement)) return false;
  if (element.closest("[data-no-scroll-reveal]")) return false;
  if (element.closest("nav, footer")) return false;
  if (element.classList.contains("site-scroll-reveal")) return false;

  const position = window.getComputedStyle(element).position;
  return position !== "absolute" && position !== "fixed";
}

export function ScrollRevealProvider() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          entry.target.classList.add("site-scroll-reveal-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.12 }
    );

    const applyReveal = () => {
      const elements = Array.from(document.querySelectorAll(revealSelector)).filter(shouldReveal);

      elements.forEach((element, index) => {
        const target = element as HTMLElement;
        target.classList.add("site-scroll-reveal");
        target.style.setProperty("--site-reveal-delay", `${(index % 5) * 70}ms`);
        observer.observe(target);
      });
    };

    applyReveal();

    const mutationObserver = new MutationObserver(applyReveal);
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);

  return null;
}
