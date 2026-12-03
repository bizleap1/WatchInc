"use client";

import React, { useEffect } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "@/components/layout/Navbar";
import HeroSlider from "@/components/hero/HeroSlider";
import FooterSection from "@/components/sections/FooterSection";
import { useStore } from "@/store/useStore";
import { getPieceById } from "@/data/collection";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

const ProductModal = dynamic(() => import("@/components/product/ProductModal"), {
    ssr: false,
});
const PrelaunchWaitlistModal = dynamic(() => import("@/components/forms/PrelaunchWaitlistModal"), {
    ssr: false,
});
const CartDrawer = dynamic(() => import("@/components/cart/CartDrawer"), {
    ssr: false,
});

export default function WatchesView({ initialOpenId = null }) {
    // One <h1> per page for SEO (the slide titles are <h2>): the watch name on a product page, the collection otherwise.
    const openPiece = initialOpenId ? getPieceById(initialOpenId) : null;
    const pageHeading = openPiece ? `${openPiece.name} — ${openPiece.stone} dial watch` : "The six stones — Watch Inc collection";
    const inspectedPiece = useStore((s) => s.inspectedPiece);
    const setInspectedPiece = useStore((s) => s.setInspectedPiece);

    // Page background (overscroll / behind sections) matches the cream theme on these pages.
    useEffect(() => {
        const html = document.documentElement;
        const prevHtml = html.style.backgroundColor;
        const prevBody = document.body.style.backgroundColor;
        html.style.backgroundColor = "#F3ECE1";
        document.body.style.backgroundColor = "#F3ECE1";
        return () => {
            html.style.backgroundColor = prevHtml;
            document.body.style.backgroundColor = prevBody;
        };
    }, []);

    useEffect(() => {
        if (typeof window === "undefined")
            return;
        const refreshTriggers = () => {
            ScrollTrigger.refresh();
        };
        window.addEventListener("load", refreshTriggers);
        if (document.fonts) {
            document.fonts.ready.then(refreshTriggers);
        }
        const timer = window.setTimeout(() => {
            ScrollTrigger.refresh();
        }, 400);
        return () => {
            window.removeEventListener("load", refreshTriggers);
            window.clearTimeout(timer);
        };
    }, []);

    return (
        <>
            <Navbar />

            <main className="w-full relative overflow-x-clip bg-[#F3ECE1]">
                <h1 className="sr-only">{pageHeading}</h1>
                {/* Six-Watch Showcase */}
                <HeroSlider isReady initialOpenId={initialOpenId} />
            </main>

            {/* Footer */}
            <FooterSection />

            {/* Interactive Overlays */}
            <ProductModal
                product={inspectedPiece}
                isOpen={Boolean(inspectedPiece)}
                onClose={() => setInspectedPiece(null)}
            />
            <PrelaunchWaitlistModal />
            <CartDrawer />
        </>
    );
}