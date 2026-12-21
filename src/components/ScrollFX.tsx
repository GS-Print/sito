"use client";

import React, { useEffect, useRef } from "react";

/* ============================================================
   ScrollFX — animazioni legate allo scorrimento della homepage.
   - Reveal on scroll: gli elementi con [data-sr] entrano in scena
     quando intersecano il viewport (una volta sola). I contenitori
     con [data-sr-stagger] distribuiscono un ritardo incrementale
     ai figli per l'effetto "onda".
   - Barra di progresso lettura fissata in alto (laser-line accent).
   - Parallax hero: l'header scorre più lento e sfuma uscendo.
   Tutto disattivato con prefers-reduced-motion.
   ============================================================ */

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function ScrollFX() {
  const barRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const reduced = prefersReducedMotion();
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-sr]"));
    let io: IntersectionObserver | null = null;
    let mo: MutationObserver | null = null;

    if (reduced || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.setAttribute("data-sr-in", ""));
    } else {
      document.querySelectorAll<HTMLElement>("[data-sr-stagger]").forEach((box) => {
        const step = Number(box.dataset.srStagger) || 90;
        Array.from(box.children).forEach((child, i) => {
          (child as HTMLElement).style.setProperty("--sr-delay", `${i * step}ms`);
        });
      });
      // Il rootMargin esteso verso l'alto rivela anche gli elementi già
      // oltrepassati (salti da ancora tipo /#contatti o scroll molto rapido),
      // che altrimenti non intersecherebbero mai il viewport.
      io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.setAttribute("data-sr-in", "");
              io?.unobserve(entry.target);
            }
          }
        },
        { rootMargin: "12000px 0px -8% 0px", threshold: 0.04 },
      );
      els.forEach((el) => io?.observe(el));
      // Elementi aggiunti dopo l'apertura (le notizie di feed.json): vanno osservati anche loro.
      mo = new MutationObserver((mutazioni) => {
        for (const m of mutazioni) m.addedNodes.forEach((n) => {
          if (!(n instanceof HTMLElement)) return;
          if (n.matches("[data-sr]")) io?.observe(n);
          n.querySelectorAll("[data-sr]").forEach((el) => io?.observe(el));
        });
      });
      mo.observe(document.body, { childList: true, subtree: true });
    }

    // Parallax solo su schermi larghi: su mobile le scritture per-frame
    // durante il momentum scroll di iOS producono scatti percepibili.
    const parallaxHero = !reduced && window.matchMedia("(min-width: 880px)").matches
      ? document.getElementById("homepage-hero")
      : null;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const doc = document.documentElement;
        const max = doc.scrollHeight - window.innerHeight;
        const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
        barRef.current?.style.setProperty("--scroll-p", p.toFixed(4));
        if (parallaxHero) {
          const y = window.scrollY;
          const fade = Math.max(0, 1 - y / 620);
          parallaxHero.style.opacity = fade.toFixed(3);
          parallaxHero.style.transform = `translate3d(0, ${Math.min(y * 0.22, 160).toFixed(1)}px, 0)`;
          parallaxHero.style.pointerEvents = fade < 0.05 ? "none" : "";
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      io?.disconnect();
      mo?.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="scroll-progress" aria-hidden="true">
      <span ref={barRef} />
    </div>
  );
}

/* Contatore animato: il server rende il valore finale (SEO/no-JS),
   al primo ingresso nel viewport il numero sale da 0 con easing. */
export function CountUp({
  value,
  duration = 1500,
}: {
  value: string | number;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const target =
    typeof value === "number" ? value : Number(String(value).replace(/[^\d]/g, ""));
  const finalText =
    typeof value === "number"
      ? new Intl.NumberFormat("it-IT", { useGrouping: "always" as Intl.NumberFormatOptions["useGrouping"] }).format(value)
      : value;

  useEffect(() => {
    const el = ref.current;
    if (!el || !Number.isFinite(target) || target <= 0) return;
    if (prefersReducedMotion() || !("IntersectionObserver" in window)) return;

    const fmt = new Intl.NumberFormat("it-IT", {
      useGrouping: "always" as Intl.NumberFormatOptions["useGrouping"],
    });
    let raf = 0;
    let started = false;
    el.textContent = fmt.format(0);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started) return;
        started = true;
        io.disconnect();
        // Se il numero è già stato oltrepassato (salto da ancora), niente
        // animazione: mostra subito il valore finale.
        if (entry.boundingClientRect.bottom < 0) {
          el.textContent = finalText;
          return;
        }
        const t0 = performance.now();
        const tick = (t: number) => {
          const p = Math.min(1, (t - t0) / duration);
          const eased = 1 - Math.pow(1 - p, 4);
          el.textContent = p < 1 ? fmt.format(Math.round(target * eased)) : finalText;
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { rootMargin: "12000px 0px -4% 0px", threshold: 0.01 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (raf) cancelAnimationFrame(raf);
      el.textContent = finalText;
    };
  }, [target, finalText, duration]);

  return <span ref={ref}>{finalText}</span>;
}
