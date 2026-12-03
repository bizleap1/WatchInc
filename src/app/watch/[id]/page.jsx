import { notFound } from "next/navigation";
import WatchesView from "@/components/views/WatchesView";
import { collection, getPieceById } from "@/data/collection";

// Static export: build one HTML page per watch -> /watch/overflow/, /watch/cherish/, ...
export async function generateStaticParams() {
    return collection.map((item) => ({ id: item.id }));
}

export async function generateMetadata({ params }) {
    const piece = getPieceById(params.id);
    if (!piece) {
        return { title: "Watch not found — Watch Inc" };
    }
    return {
        title: `${piece.name} — ${piece.stone} Dial Timepiece | Watch Inc`,
        description: `${piece.line} Numbered limited edition of 300 natural stone dials cut from raw ${piece.mineralDetails.mineralogy.toLowerCase()}.`,
        alternates: { canonical: `/watch/${piece.id}/` },
        openGraph: {
            title: `${piece.name} (${piece.stone}) — Watch Inc`,
            description: piece.line,
            images: [piece.images.front],
        },
    };
}

export default function WatchPage({ params }) {
    const piece = getPieceById(params.id);
    if (!piece) {
        notFound();
    }
    // Same showcase as /watches, opened straight on this watch's product page.
    // The cream cover is in the HTML from the first paint, so there is never a black flash while the
    // page loads; HeroSlider fades it out once the product page is open.
    return (
        <>
            <div
                id="wi-deeplink-cover"
                data-pdp-cover="true"
                aria-hidden="true"
                style={{ position: "fixed", inset: 0, zIndex: 100000, background: "#F3ECE1", pointerEvents: "none", opacity: 1 }}
            />
            <WatchesView initialOpenId={piece.id} />
        </>
    );
}