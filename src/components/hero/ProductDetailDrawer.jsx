"use client";
/**
 * Product info panel on the right of the watch (czard.com/products/veni style):
 * eyebrow → italic name → one line → ✓ spec checklist → six-stone switcher → price → waitlist CTA.
 * Position, size, refs and [data-detail-stagger] are unchanged so HeroSlider's open/close animation still works.
 */
import React, { useEffect, useRef, useState } from "react";
import { Check, Share2 } from "lucide-react";
import { useStore } from "@/store/useStore";
import { collection } from "@/data/collection";
import { SITE_CONFIG } from "@/data/site-config";

// Same palette as the homepage sections
const CREAM = "#F3ECE1";
const INK = "#28251f";
const TEXT = "#38332d";
const MUTED = "#746a5d";

function Tick() {
  return (
    <span className="shrink-0 w-[18px] h-[18px] rounded-full flex items-center justify-center" style={{ backgroundColor: "#5B4A2E" }}>
      <Check size={11} strokeWidth={3} color={CREAM} />
    </span>
  );
}

export default function ProductDetailDrawer({ slide, drawerRef, isOpen, pinWrapRef, onExtraChange }) {
  const contentRef = useRef(null);

  // Desktop: no scroll box inside the panel. The panel content moves up with the PAGE scroll while
  // the watch on the left stays sticky (HeroSlider gives its wrapper the extra height we report).
  useEffect(() => {
    const drawer = drawerRef?.current;
    const content = contentRef.current;
    if (!drawer || !content) return;
    const desktop = window.matchMedia("(min-width: 768px)");
    let extra = 0;
    let raf = 0;

    const apply = () => {
      raf = 0;
      if (!desktop.matches || !isOpen || !pinWrapRef?.current) {
        content.style.transform = "";
        return;
      }
      const scrolled = -pinWrapRef.current.getBoundingClientRect().top;
      const y = Math.min(Math.max(scrolled, 0), extra);
      content.style.transform = `translate3d(0, ${-y}px, 0)`;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(apply); };
    const measure = () => {
      extra = desktop.matches && isOpen ? Math.max(0, Math.ceil(content.scrollHeight - drawer.clientHeight)) : 0;
      onExtraChange?.(extra);
      apply();
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(content);
    ro.observe(drawer);
    window.addEventListener("scroll", onScroll, { passive: true });
    desktop.addEventListener("change", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      desktop.removeEventListener("change", measure);
      if (raf) cancelAnimationFrame(raf);
      content.style.transform = "";
      onExtraChange?.(0);
    };
  }, [isOpen, slide.id, drawerRef, pinWrapRef, onExtraChange]);

  const [copied, setCopied] = useState(false);
  const openWaitlist = useStore((s) => s.openWaitlist);
  const piece = collection.find((p) => p.id === slide.id);

  const handleShare = async () => {
    try {
      const shareUrl = `${window.location.origin}/watch/${slide.id}/`;
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareUrl);
      }
    }
    catch { /* ignore */ }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const checklist = [
    slide.size || "38MM",
    "Brushed stainless steel case",
    `Natural ${(slide.stoneLabel || "").toLowerCase()} dial`,
    "Individually numbered dial",
    `Limited to ${SITE_CONFIG.editionPerStone} pieces`,
    "Unisex",
  ];

  return (<aside ref={drawerRef} aria-label={`${slide.titleLine1} product details`} aria-hidden={!isOpen} className={`absolute z-30 font-sans overflow-y-auto md:overflow-hidden overscroll-contain
        bottom-0 left-0 right-0 h-[54%] md:top-0 md:bottom-0 md:left-auto md:right-0 md:h-full md:w-[50vw]
        translate-y-full md:translate-y-0 md:translate-x-full shadow-2xl md:shadow-none ${isOpen ? "pointer-events-auto" : "pointer-events-none"}`}
    style={{ backgroundColor: CREAM, color: INK }}>
    <div ref={contentRef} className="min-h-full flex flex-col px-6 py-7 md:px-[3vw] lg:px-[3.5vw] md:pt-[48px] md:pb-10 will-change-transform">

      {/* Eyebrow + italic name + one line */}
      <div data-detail-stagger>
        <p className="m-0 uppercase text-[11px] tracking-[0.19em]" style={{ color: MUTED }}>
          {slide.stoneLabel}
        </p>
        <h2 className="mt-3 mb-0 font-serif font-normal uppercase text-[clamp(36px,3.2vw,50px)] leading-none tracking-[0.12em]">
          {slide.titleLine1}
        </h2>
        <p className="mt-4 mb-0 font-serif italic text-[20px] leading-[1.45]" style={{ color: TEXT }}>
          {piece?.line || slide.filmHeadline}
        </p>
      </div>

      {/* ✓ Spec checklist */}
      <ul data-detail-stagger className="mt-6 mb-0 p-0 list-none flex flex-col gap-3">
        {checklist.map((item) => (
          <li key={item} className="flex items-center gap-3 uppercase text-[11px] tracking-[0.16em]">
            <Tick />
            {item}
          </li>
        ))}
      </ul>

      {/* Six-stone switcher (like czard's Veni / Vidi / Vici thumbnails) */}
      <div data-detail-stagger className="mt-7 pt-6 border-t border-[#cfc4b5]">
        <p className="m-0 uppercase text-[11px] tracking-[0.19em]" style={{ color: MUTED }}>The six stones</p>
        <div className="mt-3 grid grid-cols-6 gap-2">
          {collection.map((p) => {
            const active = p.id === slide.id;
            return (
              // plain <a>: a full load of /watch/<id>/ opens the chosen watch
              <a
                key={p.id}
                href={`/watch/${p.id}/`}
                aria-label={`${p.name}, ${p.stone}`}
                aria-current={active ? "true" : undefined}
                className="relative block aspect-[3/4] border transition-colors hover:border-[#b9ad9c]"
                style={{ borderColor: active ? INK : "transparent" }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.images.front} alt="" className="absolute inset-0 w-full h-full object-contain p-1" draggable={false} />
              </a>
            );
          })}
        </div>
      </div>

      {/* Price + CTA */}
      <div data-detail-stagger className="mt-auto pt-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="m-0 font-serif text-[28px] leading-none">{SITE_CONFIG.watchPrice}</p>
            <p className="mt-2 mb-0 text-[12px]" style={{ color: MUTED }}>
              {slide.dialRangeLabel}
            </p>
          </div>
          <button type="button" onClick={handleShare} data-cursor="LINK" aria-label="Copy link to this watch"
            className="shrink-0 flex items-center gap-2 text-[11px] uppercase tracking-[0.19em] hover:opacity-70 transition-opacity cursor-pointer" style={{ color: MUTED }}>
            {copied ? <Check size={13} strokeWidth={1.5} /> : <Share2 size={13} strokeWidth={1.5} />}
            {copied ? "Copied" : "Share"}
          </button>
        </div>
        <button type="button" onClick={() => openWaitlist(slide.id)} data-cursor="LINK"
          className="mt-5 w-full py-4 font-normal uppercase text-[11px] tracking-[0.19em] transition-opacity hover:opacity-90 cursor-pointer"
          style={{ backgroundColor: INK, color: CREAM }}>
          Join the waitlist
        </button>
        <p className="mt-4 mb-0 text-[12px] leading-[1.6]" style={{ color: MUTED }}>
          {slide.bodyCopy}
        </p>
      </div>
    </div>
  </aside>);
}