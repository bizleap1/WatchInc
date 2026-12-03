import WatchesView from "@/components/views/WatchesView";

export const metadata = {
    title: "The Six Stones — Watch Inc",
    description: "Six natural stone dial watches. Numbered, limited editions of 300 per stone.",
    alternates: { canonical: "/watches/" },
};

export default function WatchesPage() {
    return <WatchesView />;
}