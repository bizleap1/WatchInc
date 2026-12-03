"use client";

import Image from "next/image";
import { collection } from "@/data/collection";
import { SITE_CONFIG } from "@/data/site-config";
import { useStore } from "@/store/useStore";

// Same palette as the homepage sections (Ritual, Dial variation, Selenite)
const CREAM = "#F3ECE1";
const INK = "#28251f";
const TEXT = "#38332d";
const MUTED = "#746a5d";
const LINE = "#cfc4b5";

/**
 * /watches/ — below the slider:
 *  1. All six watches in a grid (each opens its product page)
 *  2. A short waitlist strip
 */
export default function CollectionGridSection() {
    const openWaitlist = useStore((s) => s.openWaitlist);

    return (
        <div style={{ backgroundColor: CREAM, color: INK }}>
            {/* ===== 1. THE SIX WATCHES ===== */}
            <section aria-labelledby="collection-grid-heading" className="px-4 md:px-6 pt-20 md:pt-28">
                <div className="text-center mb-10 md:mb-14">
                    <p className="m-0 font-sans uppercase text-[11px] tracking-[0.19em]" style={{ color: MUTED }}>
                        The collection
                    </p>
                    <h2 id="collection-grid-heading" className="mt-4 mb-0 font-serif font-normal text-[clamp(38px,4.4vw,64px)] leading-[1.08] tracking-[-0.02em]">
                        Six stones. <span className="italic">Six intentions.</span>
                    </h2>
                </div>

                <ul className="grid grid-cols-2 md:grid-cols-3 gap-x-3 gap-y-10 md:gap-x-5 md:gap-y-14 m-0 p-0 list-none">
                    {collection.map((p) => (
                        <li key={p.id}>
                            {/* plain <a>: a full load of /watch/<id>/ opens that watch's product page */}
                            <a href={`/watch/${p.id}/`} className="group block no-underline" style={{ color: INK }}>
                                <div className="relative aspect-[4/5] overflow-hidden" style={{ backgroundColor: `${p.colors?.accent || "#B58E4A"}26` }}>
                                    <Image
                                        src={`/watches/${p.id}/${p.id}.webp`}
                                        alt={`${p.name} — ${p.stone} dial watch`}
                                        fill
                                        sizes="(max-width: 768px) 50vw, 33vw"
                                        className="object-contain p-[10%] transition-transform duration-700 group-hover:scale-[1.04]"
                                    />
                                    <span className="absolute left-3 top-3 md:left-4 md:top-4 font-sans uppercase text-[10px] tracking-[0.19em]" style={{ color: MUTED }}>
                                        {p.stone}
                                    </span>
                                </div>
                                <div className="mt-4 flex items-baseline justify-between gap-3">
                                    <h3 className="m-0 font-serif font-normal uppercase text-[clamp(20px,2vw,28px)] tracking-[0.08em] leading-none">
                                        {p.name}
                                    </h3>
                                    <span className="hidden sm:inline font-sans uppercase text-[11px] tracking-[0.19em] border-b border-current pb-[2px] transition-opacity group-hover:opacity-60">
                                        View
                                    </span>
                                </div>
                                <p className="mt-2 mb-0 font-serif italic text-[16px] md:text-[19px] leading-[1.35]" style={{ color: TEXT }}>
                                    {p.intention}
                                </p>
                            </a>
                        </li>
                    ))}
                </ul>
            </section>

            {/* ===== 2. WAITLIST STRIP ===== */}
            <section aria-labelledby="collection-waitlist-heading" className="px-6 pt-24 md:pt-32 pb-24 md:pb-32 text-center">
                <div className="mx-auto max-w-[640px] pt-14 md:pt-16 border-t" style={{ borderColor: LINE }}>
                    <p className="m-0 font-sans uppercase text-[11px] tracking-[0.19em]" style={{ color: MUTED }}>
                        {SITE_CONFIG.editionLabel}
                    </p>
                    <h2 id="collection-waitlist-heading" className="mt-4 mb-0 font-serif font-normal text-[clamp(34px,3.8vw,54px)] leading-[1.1] tracking-[-0.02em]">
                        Be first when <span className="italic">they open.</span>
                    </h2>
                    <button
                        type="button"
                        onClick={() => openWaitlist()}
                        className="mt-9 px-12 py-4 font-sans font-normal uppercase text-[11px] tracking-[0.19em] border border-[#28251f] bg-[#28251f] text-[#F3ECE1] transition-colors cursor-pointer hover:bg-transparent hover:text-[#28251f]"
                    >
                        Join the waitlist
                    </button>
                </div>
            </section>
        </div>
    );
}