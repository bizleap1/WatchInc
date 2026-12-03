"use client";
/**
 * Left side of the product page, modelled on czard.com/products/veni:
 *  - czard-style vertical gradient background, in our cream theme
 *  - two tachymeter rings behind the watch turning in opposite directions (one turn ≈ 30s)
 * Ring artwork lives in ./pdpRings.js. Sits between the colour panel (z25) and the watch (z27).
 * Desktop only, decorative.
 */
import React, { useMemo } from "react";
import { outerRingSVG, innerRingSVG } from "./pdpRings";

// Same top-dark → bottom-light effect as czard, in the site's cream theme
// (bottom colour = the right panel / navbar cream, so both halves feel like one page)
// Same top-dark → bottom-light effect as czard, in the site's cream theme
// (bottom colour = the right panel / navbar cream, so both halves feel like one page)
const BG = "linear-gradient(180deg, #D9CAB3 0%, #E9DFCF 55%, #F3ECE1 100%)";

export default function PdpDialStage({ isOpen }) {
    const outer = useMemo(() => outerRingSVG(), []);
    const inner = useMemo(() => innerRingSVG(), []);
    return (
        <div
            aria-hidden="true"
            className="hidden md:block absolute inset-y-0 left-0 w-[50vw] z-[26] pointer-events-none overflow-hidden"
            style={{
                background: BG,
                opacity: isOpen ? 1 : 0,
                transition: isOpen ? "opacity 0.9s ease 0.35s" : "opacity 0.35s ease",
            }}
        >
            {/* Ring box ≈ 81% of the height, centred on the watch */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 aspect-square h-[min(81%,46vw)]">
                <svg viewBox="0 0 1000 1000" className="absolute inset-0 w-full h-full wi-pdp-ring-outer" dangerouslySetInnerHTML={{ __html: outer }} />
                <svg viewBox="0 0 1000 1000" className="absolute inset-0 w-full h-full wi-pdp-ring-inner" dangerouslySetInnerHTML={{ __html: inner }} />
            </div>

            <style>{`
        @keyframes wiPdpSpin { to { transform: rotate(360deg); } }
        @keyframes wiPdpSpinBack { to { transform: rotate(-360deg); } }
        .wi-pdp-ring-inner { animation: wiPdpSpin 30s linear infinite; }
        .wi-pdp-ring-outer { animation: wiPdpSpinBack 30s linear infinite; }
        @media (prefers-reduced-motion: reduce) {
          .wi-pdp-ring-outer, .wi-pdp-ring-inner { animation: none; }
        }
      `}</style>
        </div>
    );
}