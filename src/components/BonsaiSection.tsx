export default function BonsaiSection() {
    return (
        <section id="bonsai" className="flex flex-col gap-y-12">
            <div className="text-center">
                <h2 className="text-2xl md:text-3xl font-serif font-bold text-emerald-900 mb-4">Nos bonsaïs &amp; objets d&apos;art</h2>
                <p className="text-emerald-700">Découvrez des pièces uniques, cultivées avec patience et passion. Chaque arbre raconte une histoire.</p>
            </div>
            <div className="flex flex-col md:flex-row gap-8">
                <div className="flex-1 bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow">
                    <div className="h-48 bg-emerald-100">
                        <img src="https://images.unsplash.com/photo-1559133171-df1ff588e59f" alt="Érables du Japon" className="w-full h-full object-cover" />
                    </div>
                    <div className="p-6">
                        <h3 className="text-xl font-bold text-emerald-900 mb-2">Érables du Japon</h3>
                        <p className="text-emerald-700">Des couleurs flamboyantes au fil des saisons. Parfaits pour apporter de l&apos;élégance à votre jardin.</p>
                    </div>
                </div>
                <div className="flex-1 bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow">
                    <div className="h-48 bg-emerald-100">
                        <img src="https://images.unsplash.com/photo-1755412439894-eb06a908f494" alt="Conifères centenaires" className="w-full h-full object-cover" />
                    </div>
                    <div className="p-6">
                        <h3 className="text-xl font-bold text-emerald-900 mb-2">Conifères centenaires</h3>
                        <p className="text-emerald-700">La force tranquille de la nature. Des pins et genévriers travaillés dans la pure tradition.</p>
                    </div>
                </div>
                <div className="flex-1 bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow">
                    <div className="h-48 bg-emerald-100">
                        <img src="https://images.unsplash.com/photo-1566567109852-0e4025816e3d" alt="Objets d&apos;art" className="w-full h-full object-cover" />
                    </div>
                    <div className="p-6">
                        <h3 className="text-xl font-bold text-emerald-900 mb-2">Objets d&apos;art</h3>
                        <p className="text-emerald-700">Lanternes en pierre, bassins et statues pour créer une atmosphère zen et harmonieuse.</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
