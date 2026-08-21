import Footer from "@/components/Footer";
import Header from "@/components/Header";

export default function Home() {
    return (
        <div className="min-h-dvh flex flex-col bg-stone-100 text-stone-900">
            <Header />
            <main className="grow">
                <div className="max-w-7xl mx-auto py-20 px-4 md:px-0 flex flex-col gap-y-8">
                    <div className="text-center">
                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-emerald-900">Contact &amp; accès</h2>
                    </div>
                    <div className="text-center">
                        <p className="text-lg md:text-xl text-stone-700">Vous avez une question sur nos bonsaïs ou souhaitez réserver un gîte ?<br />N&apos;hésitez pas à nous contacter ou à venir nous rendre visite à la pépinière.</p>
                    </div>
                    <div className="flex flex-col md:flex-row gap-16 bg-white p-8 rounded-2xl shadow-sm border border-stone-100">
                        <div className="flex-1 flex flex-col gap-y-4">
                            <h3 className="text-2xl font-serif font-bold text-emerald-900">Nos coordonnées</h3>
                            <div>
                                <p className="font-bold text-stone-900">Adresse</p>
                                <p className="text-stone-700">Kerharno<br />56950 Crach</p>
                            </div>
                            <div>
                                <p className="font-bold text-stone-900">Téléphone</p>
                                <p className="text-stone-700">06 83 48 89 75</p>
                            </div>
                            <div>
                                <p className="font-bold text-stone-900">Email</p>
                                <p className="text-stone-700">dragonphenix56@gmail.com</p>
                            </div>
                        </div>
                        <div className="flex-1 flex flex-col gap-y-4">
                            <h3 className="text-2xl font-serif font-bold text-emerald-900">Horaires d&apos;ouverture</h3>
                            <ul className="flex flex-col gap-y-2">
                                <li className="flex justify-between border-b border-stone-100 pb-2">
                                    <span className="text-stone-700">Lundi</span>
                                    <span className="text-emerald-700">Fermé</span>
                                </li>
                                <li className="flex justify-between border-b border-stone-100 pb-2">
                                    <span className="text-stone-700">Mardi</span>
                                    <span className="text-stone-900">10h - 12h, 14h - 19h</span>
                                </li>
                                <li className="flex justify-between border-b border-stone-100 pb-2">
                                    <span className="text-stone-700">Mercredi</span>
                                    <span className="text-stone-900">10h - 12h, 14h - 19h</span>
                                </li>
                                <li className="flex justify-between border-b border-stone-100 pb-2">
                                    <span className="text-stone-700">Jeudi</span>
                                    <span className="text-stone-900">10h - 12h, 14h - 19h</span>
                                </li>
                                <li className="flex justify-between border-b border-stone-100 pb-2">
                                    <span className="text-stone-700">Vendredi</span>
                                    <span className="text-stone-900">10h - 12h, 14h - 19h</span>
                                </li>
                                <li className="flex justify-between border-b border-stone-100 pb-2">
                                    <span className="text-stone-700">Samedi</span>
                                    <span className="text-stone-900">10h - 12h, 14h - 19h</span>
                                </li>
                                <li className="flex justify-between border-b border-stone-100 pb-2">
                                    <span className="text-stone-700">Dimanche</span>
                                    <span className="text-stone-900">10h - 12h, 14h - 19h</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
