import BonsaiSection from "@/components/BonsaiSection";
import Footer from "@/components/Footer";
import GiteSection from "@/components/GiteSection";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";

export default function Home() {
    return (
        <div className="min-h-dvh flex flex-col bg-stone-100 text-stone-900">
            <Header />
            <main className="grow">
                <HeroSection />
                <div className="max-w-7xl mx-auto py-20 px-4 md:px-0 flex flex-col gap-y-16">
                    <BonsaiSection />
                    <GiteSection />
                </div>
            </main>
            <Footer />
        </div>
    );
}
