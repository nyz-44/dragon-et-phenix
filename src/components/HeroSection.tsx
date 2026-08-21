import Link from "next/link";

export default function HeroSection() {
    return (
        <section className="bg-linear-to-br from-emerald-900 to-emerald-700">
            <div className="max-w-7xl mx-auto py-20 px-4 md:px-0 flex flex-col gap-y-8">
                <div className="text-center">
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-stone-100">L&apos;art du bonsaï &amp; l&apos;accueil en gîte</h2>
                </div>
                <div className="text-center">
                    <p className="text-lg md:text-xl text-stone-100">Découvrez un havre de paix où se rencontrent la passion du végétal et l&apos;authenticité de nos hébergements de charme.<br />Une parenthèse hors du temps.</p>
                </div>
                <div className="flex flex-col md:flex-row justify-center gap-8">
                    <div className="flex justify-center">
                        <Link href="#bonsai" className="inline-block bg-white hover:bg-stone-100 text-emerald-900 font-bold px-8 py-4 rounded-4xl shadow-md hover:shadow-xl transition-all">Visiter la pépinière</Link>
                    </div>
                    <div className="flex justify-center">
                        <Link href="#gite" className="inline-block border-2 border-white hover:bg-stone-100 text-white hover:text-emerald-900 font-bold px-8 py-4 rounded-4xl shadow-md hover:shadow-xl transition-all">Découvrir nos gîtes</Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
