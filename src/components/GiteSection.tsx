import Link from "next/link";

export default function GiteSection() {
    return (
        <section id="gite" className="flex flex-col gap-y-12">
            <div className="text-center">
                <h2 className="text-2xl md:text-3xl font-serif font-bold text-emerald-900 mb-4">Séjournez chez nous</h2>
                <p className="text-emerald-700">Profitez du calme de notre pépinière. Nous vous proposons quatre gîtes de charme, tout équipés, idéaux pour vous ressourcer en pleine nature.</p>
            </div>
            <div className="flex flex-col md:flex-row gap-8">
                <div className="flex flex-col flex-1 bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow">
                    <div className="h-48 bg-stone-100">
                        <img src="https://a0.muscache.com/im/pictures/hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MzU1MzU0MTE=/original/7b448e68-7f48-42b6-b1f9-a7eea8e49771.jpeg" alt="Asian Attitude" className="w-full h-full object-cover" />
                    </div>
                    <div className="p-6 flex flex-col grow">
                        <h3 className="text-xl font-bold text-emerald-900 mb-2">Asian Attitude</h3>
                        <p className="text-emerald-700 mb-4 grow">Gîte de 32m² • Studio tout confort en rez-de-chaussée entièrement rénové dans un corps de ferme • Ambiance calme &amp; asiatique.</p>
                        <div>
                            <Link href="https://www.airbnb.com/rooms/35535411" target="_blank" rel="noopener noreferrer" className="inline-block bg-emerald-700 hover:bg-emerald-900 transition-colors text-white px-6 py-4 rounded-xl">Réserver sur Airbnb</Link>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col flex-1 bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow">
                    <div className="h-48 bg-stone-100">
                        <img src="https://a0.muscache.com/im/pictures/hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MzU1Mzc4MTA=/original/578ad5a9-f23e-4e81-81d7-ce6bab0523dd.jpeg" alt="Printemps Vietnamien" className="w-full h-full object-cover" />
                    </div>
                    <div className="p-6 flex flex-col grow">
                        <h3 className="text-xl font-bold text-emerald-900 mb-2">Printemps Vietnamien</h3>
                        <p className="text-emerald-700 mb-4 grow">Gîte de 50m² • Duplex tout confort entièrement rénové dans un corps de ferme • Ambiance calme &amp; asiatique.</p>
                        <div>
                            <Link href="https://www.airbnb.com/rooms/35537810" target="_blank" rel="noopener noreferrer" className="inline-block bg-emerald-700 hover:bg-emerald-900 transition-colors text-white px-6 py-4 rounded-xl">Réserver sur Airbnb</Link>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col flex-1 bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow">
                    <div className="h-48 bg-stone-100">
                        <img src="https://a0.muscache.com/im/pictures/hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6NTA0NTI4OTI=/original/6c77cb3e-8594-41a5-a197-728e23072a85.jpeg" alt="Rêve de Bambou" className="w-full h-full object-cover" />
                    </div>
                    <div className="p-6 flex flex-col grow">
                        <h3 className="text-xl font-bold text-emerald-900 mb-2">Rêve de Bambou</h3>
                        <p className="text-emerald-700 mb-4 grow">Gîte de 30m² • Studio tout confort en rez-de-chaussée entièrement rénové dans un corps de ferme • Ambiance calme & asiatique.</p>
                        <div>
                            <Link href="https://www.airbnb.com/rooms/50452892" target="_blank" rel="noopener noreferrer" className="inline-block bg-emerald-700 hover:bg-emerald-900 transition-colors text-white px-6 py-4 rounded-xl">Réserver sur Airbnb</Link>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col flex-1 bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow">
                    <div className="h-48 bg-stone-100">
                        <img src="https://a0.muscache.com/im/pictures/hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MTIyNDAzMTc2MTU0NjMyMjIzNw==/original/f4cd4897-16c2-420e-a029-5861acb5c054.jpeg" alt="Secret de Bali" className="w-full h-full object-cover" />
                    </div>
                    <div className="p-6 flex flex-col grow">
                        <h3 className="text-xl font-bold text-emerald-900 mb-2">Secret de Bali</h3>
                        <p className="text-emerald-700 mb-4 grow">Gîte de 90m² • Idéal pour 4 adultes &amp; 2 enfants • Logement tout confort entièrement rénové dans un corps de ferme • Ambiance calme &amp; asiatique.</p>
                        <div>
                            <Link href="https://www.airbnb.com/rooms/1224031761546322237" target="_blank" rel="noopener noreferrer" className="inline-block bg-emerald-700 hover:bg-emerald-900 transition-colors text-white px-6 py-4 rounded-xl">Réserver sur Airbnb</Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
