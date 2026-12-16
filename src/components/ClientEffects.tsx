"use client";

import { useEffect } from "react";

/**
 * 60fps GPU-only visual effects inspired by prunex1.com + motionsites.ai/design/podcast-agency:
 * - IntersectionObserver [data-reveal] animations
 * - Cursor spotlight on .spot cards
 * - Subtle magnetic pull on [data-magnetic] pill buttons
 * - Progressive stroke-dashoffset drawing for the Onair-style cobalt SVG S-curve roadmap
 */
export default function ClientEffects() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -6% 0px" }
    );

    const scan = () => {
      document
        .querySelectorAll("[data-reveal]:not(.is-in)")
        .forEach((el) => {
          if (reduced) {
            el.classList.add("is-in");
          } else {
            io.observe(el);
          }
        });
    };
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });

    const fine = window.matchMedia("(pointer: fine)").matches && !reduced;
    let activeMagnet: HTMLElement | null = null;

    const onMove = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      const spotEl = target?.closest?.(".spot") as HTMLElement | null;
      if (spotEl) {
        const r = spotEl.getBoundingClientRect();
        spotEl.style.setProperty("--mx", `${e.clientX - r.left}px`);
        spotEl.style.setProperty("--my", `${e.clientY - r.top}px`);
      }
      if (!fine) return;
      const magnet = target?.closest?.("[data-magnetic]") as HTMLElement | null;
      if (activeMagnet && activeMagnet !== magnet) {
        activeMagnet.style.transform = "";
        activeMagnet = null;
      }
      if (magnet) {
        const r = magnet.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        magnet.style.transform = `translate3d(${(dx * 0.16).toFixed(1)}px, ${(dy * 0.22).toFixed(1)}px, 0)`;
        activeMagnet = magnet;
      }
    };

    const onLeave = () => {
      if (activeMagnet) {
        activeMagnet.style.transform = "";
        activeMagnet = null;
      }
    };

    // Scroll-drawn cobalt S-curve path (Onair Frame 4)
    const updateSvgDraw = () => {
      const paths = document.querySelectorAll<SVGPathElement>("[data-svg-draw]");
      paths.forEach((path) => {
        const len = path.getTotalLength();
        if (!path.dataset.lenInit) {
          path.style.strokeDasharray = `${len}`;
          path.style.strokeDashoffset = reduced ? "0" : `${len}`;
          path.dataset.lenInit = "1";
        }
        if (reduced) return;
        const container = path.closest("[data-roadmap-section]") || path;
        const rect = container.getBoundingClientRect();
        const vh = window.innerHeight;
        const rawProgress = (vh * 0.72 - rect.top) / Math.max(1, rect.height * 0.85);
        const clamped = Math.min(1, Math.max(0.05, rawProgress));
        path.style.strokeDashoffset = `${len * (1 - clamped)}`;
      });
    };

    updateSvgDraw();
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("scroll", updateSvgDraw, { passive: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", updateSvgDraw);
    };
  }, []);

  return null;
}
