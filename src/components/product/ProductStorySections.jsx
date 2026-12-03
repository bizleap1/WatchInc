"use client";
/**
 * Sections below the product hero (czard.com/products/veni style):
 *  1. Three tall images (full screen height, like czard)
 *  2. Looping video banner (video per watch: src/data/films.js → PDP_BANNER_VIDEOS)
 *  3. Stone story
 *  4. "Beyond the design" spec table with the watch image
 *  5. More watches (every watch except this one, as a carousel that clearly continues)
 *  6. Final CTA
 */
import { useRef } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { collection } from "@/data/collection";
import { PDP_BANNER_VIDEOS } from "@/data/films";
import { getPdpStripImages } from "@/data/pdpImages";
import { SITE_CONFIG } from "@/data/site-config";
import { useStore } from "@/store/useStore";

// Same palette as the homepage sections (Ritual, Dial variation, Selenite)
const CREAM = "#F3ECE1";
const INK = "#28251f";
const TEXT = "#38332d";
const MUTED = "#746a5d";
const LINE = "#cfc4b5";
const SAND = "#e3d7c6";

function Eyebrow({ children, color = MUTED }) {
  return (
    <p className="m-0 font-sans uppercase text-[11px] tracking-[0.19em]" style={{ color }}>
      {children}
    </p>
  );
}

export default function ProductStorySections({ product }) {
  const openWaitlist = useStore((state) => state.openWaitlist);
  const railRef = useRef(null);
  if (!product) return null;

  const join = () => openWaitlist(product.id);
  const poster = `/videos/${product.id}-poster.jpg`;
  const bannerVideo = PDP_BANNER_VIDEOS[product.id];
  const watchImage = `/watches/${product.id}/${product.id}.webp`;
  const stone = product.stone.toLowerCase();
  const others = collection.filter((p) => p.id !== product.id);

  // Images for this section are set in src/data/pdpImages.js
  const stripAlts = [`${product.name} close-up`, `${product.name} being finished by hand`, `${product.name} on the wrist`];
  const strip = getPdpStripImages(product).map((img, i) => ({ ...img, alt: stripAlts[i] }));

  const specRows = [
    ["Model", `${product.name} — ${product.stone}`],
    ["Case", "38mm brushed stainless steel"],
    ["Dial", `Natural ${stone}, no two alike`],
    ["Mineral", product.mineralDetails?.mineralogy],
    ["Structure", product.mineralDetails?.growthStructure],
    ["Numbering", product.dialNumberRange],
    ["Edition", SITE_CONFIG.editionLabel],
    ["Bracelet", "Stainless steel"],
    ["Ritual", "Performed before dispatch"],
    ["Optional add-on", "Selenite resting plate"],
  ].filter(([, v]) => v);

  const scrollRail = (dir) => {
    const rail = railRef.current;
    if (!rail) return;
    const card = rail.querySelector("[data-card]");
    const step = card ? card.getBoundingClientRect().width + 16 : rail.clientWidth * 0.8;
    rail.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <div style={{ backgroundColor: CREAM, color: INK }}>
      {/* ===== 1. THREE TALL IMAGES (czard size: full screen height) ===== */}
      <section aria-label={`${product.name} gallery`} className="grid grid-cols-1 md:grid-cols-3 gap-2 px-2 pt-2">
        {strip.map((img) => (
          <div key={img.src} className="relative w-full aspect-[4/5] md:aspect-auto md:h-[100svh] md:min-h-[560px] overflow-hidden" style={{ backgroundColor: SAND }}>
            <Image src={img.src} alt={img.alt} fill sizes="(max-width: 768px) 100vw, 33vw" className={img.contain ? "object-contain p-[8%]" : "object-cover"} />
          </div>
        ))}
      </section>

      {/* ===== 2. VIDEO BANNER (czard's looping video frame) ===== */}
      {bannerVideo && (
        <section aria-label={`${product.name} film`} className="px-2 pt-2">
          <div className="relative w-full aspect-[16/9] md:aspect-[2.6/1] overflow-hidden" style={{ backgroundColor: SAND }}>
            <video
              key={bannerVideo}
              className="absolute inset-0 w-full h-full object-cover"
              src={bannerVideo}
              poster={bannerVideo.replace(".mp4", "-poster.jpg")}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-hidden="true"
            />
          </div>
        </section>
      )}

      {/* ===== 3. STONE STORY (image + copy, same layout as the homepage Ritual section) ===== */}
      <section aria-labelledby="pdp-story" className="grid grid-cols-1 md:grid-cols-[1.15fr_1fr] gap-8 md:gap-[clamp(36px,5vw,80px)] items-center px-4 md:px-6 pt-20 md:pt-28">
        <div className="relative aspect-[4/3] overflow-hidden" style={{ backgroundColor: SAND }}>
          <Image src={product.images.dialMacro} alt={`${product.stone} natural mineral texture`} fill sizes="(max-width: 768px) 100vw, 55vw" className="object-cover" />
        </div>
        <div className="md:pr-[4vw]">
          <Eyebrow>The stone</Eyebrow>
          <h2 id="pdp-story" className="mt-4 mb-7 font-serif font-normal text-[clamp(38px,4vw,60px)] leading-[1.08] tracking-[-0.02em]">
            What <span className="italic">{product.stone}</span> has meant, for a very long time.
          </h2>
          <p className="m-0 font-serif italic text-[clamp(20px,1.8vw,26px)] leading-[1.4]" style={{ color: TEXT }}>{product.line || product.intention}</p>
          <p className="mt-6 mb-0 max-w-[470px] text-[15px] md:text-[16px] leading-[1.85]" style={{ color: "#5c554b" }}>
            {product.mineralDetails?.growthStructure}. {product.mineralDetails?.veiningDescription}. Each dial is cut from its own piece of stone,
            so the one on your wrist is the only one like it.
          </p>
          <p className="mt-8 mb-0 pt-6 border-t text-[12px] leading-[1.8]" style={{ borderColor: LINE, color: MUTED }}>Stone meanings belong to cultural and crystal traditions.</p>
        </div>
      </section>

      {/* ===== 4. BEYOND THE DESIGN ===== */}
      <section aria-labelledby="pdp-specs" className="grid grid-cols-1 md:grid-cols-2 gap-10 px-4 md:px-6 pt-20 md:pt-28">
        <div className="relative aspect-[4/5] md:aspect-auto md:min-h-[620px] overflow-hidden" style={{ backgroundColor: SAND }}>
          <Image src={watchImage} alt={`${product.name} watch`} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-contain p-[8%]" />
        </div>
        <div className="md:self-center">
          <Eyebrow>Specifications</Eyebrow>
          <h2 id="pdp-specs" className="mt-4 mb-8 font-serif font-normal text-[clamp(38px,4vw,60px)] leading-[1.08] tracking-[-0.02em]">
            Beyond the design.
          </h2>
          <dl className="m-0">
            {specRows.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[140px_1fr] gap-4 py-3 border-b" style={{ borderColor: LINE }}>
                <dt className="font-sans uppercase text-[11px] tracking-[0.2em]" style={{ color: MUTED }}>{k}</dt>
                <dd className="m-0 text-[14px]" style={{ color: TEXT }}>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ===== 5. MORE WATCHES (all except this one — cards run off the edge to show there is more) ===== */}
      <section aria-labelledby="pdp-more" className="pt-20 md:pt-28">
        <div className="flex items-end justify-between gap-6 px-4 md:px-6 mb-8">
          <div>
            <Eyebrow>More from the collection</Eyebrow>
            <h2 id="pdp-more" className="mt-4 mb-0 font-serif font-normal text-[clamp(38px,4vw,60px)] leading-[1.08] tracking-[-0.02em]">
              {others.length} more stones, <span className="italic">{others.length} more stories</span>.
            </h2>
          </div>
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <button type="button" onClick={() => scrollRail(-1)} aria-label="Previous watches" className="w-11 h-11 rounded-full border flex items-center justify-center hover:bg-[#28251f] hover:text-[#F3ECE1] transition-colors cursor-pointer" style={{ borderColor: "#b9ad9c" }}>
              <ArrowLeft size={16} strokeWidth={1.5} />
            </button>
            <button type="button" onClick={() => scrollRail(1)} aria-label="More watches" className="w-11 h-11 rounded-full border flex items-center justify-center hover:bg-[#28251f] hover:text-[#F3ECE1] transition-colors cursor-pointer" style={{ borderColor: "#b9ad9c" }}>
              <ArrowRight size={16} strokeWidth={1.5} />
            </button>
          </div>
        </div>
        <div
          ref={railRef}
          data-lenis-prevent-wheel
          className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pl-4 md:pl-6 pr-4 md:pr-6 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {others.map((p) => (
            // plain <a>: full load of /watch/<id>/ opens that watch's product page
            <a
              key={p.id}
              data-card
              href={`/watch/${p.id}/`}
              className="group shrink-0 snap-start w-[78vw] sm:w-[46vw] md:w-[30vw] lg:w-[27vw] block"
            >
              <div className="relative aspect-[4/5] overflow-hidden" style={{ backgroundColor: `${p.colors?.accent || "#B58E4A"}26` }}>
                <Image src={`/watches/${p.id}/${p.id}.webp`} alt={`${p.name} — ${p.stone}`} fill sizes="(max-width: 768px) 78vw, 28vw" className="object-contain p-[10%] transition-transform duration-700 group-hover:scale-[1.04]" />
                <span className="absolute left-4 top-4 font-sans uppercase text-[10px] tracking-[0.24em]" style={{ color: MUTED }}>{p.stone}</span>
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-4">
                <p className="m-0 font-serif italic text-[28px] leading-none">{p.name}</p>
                <span className="font-sans uppercase text-[11px] tracking-[0.18em] border-b border-current pb-[2px] transition-opacity group-hover:opacity-60">View</span>
              </div>
              <p className="mt-2 mb-0 text-[14px]" style={{ color: MUTED }}>{p.intention}</p>
            </a>
          ))}
        </div>
      </section>

      {/* ===== 6. FINAL CTA ===== */}
      <section className="px-4 md:px-6 pt-20 md:pt-28 pb-24 text-center">
        <Eyebrow>{product.dialNumberRange}</Eyebrow>
        <h2 className="mt-4 mb-0 font-serif italic font-normal text-[clamp(40px,5.4vw,80px)] leading-[1.02] tracking-[-0.02em]">{product.intention}</h2>
        <button
          type="button"
          onClick={join}
          className="mt-10 px-12 py-4 font-sans font-normal uppercase text-[11px] tracking-[0.19em] transition-opacity hover:opacity-90 cursor-pointer"
          style={{ backgroundColor: INK, color: CREAM }}
        >
          Join the waitlist
        </button>
        <p className="mt-8 mx-auto mb-0 max-w-[560px] text-[12px] leading-[1.6]" style={{ color: MUTED }}>
          {SITE_CONFIG.disclaimer}
        </p>
      </section>
    </div>
  );
}