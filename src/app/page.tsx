export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-stone-50">
      <header className="bg-emerald-800 text-white shadow-md">
        <div className="max-w-6xl mx-auto p-6 flex justify-between items-center">
          <h1 className="text-2xl font-bold tracking-wider font-serif">Dragon et Phénix</h1>
          <nav>
            <ul className="flex space-x-6">
              <li><a href="#" className="hover:text-emerald-200 transition">Accueil</a></li>
              <li><a href="#" className="hover:text-emerald-200 transition">Catalogue</a></li>
              <li><a href="#" className="hover:text-emerald-200 transition">Contact</a></li>
            </ul>
          </nav>
        </div>
      </header>
      <main className="flex-grow max-w-6xl mx-auto w-full p-6 flex flex-col items-center justify-center">
        <section className="text-center py-20">
          <h2 className="text-4xl md:text-5xl font-extrabold text-emerald-900 mb-6 font-serif">
            L&apos;excellence végétale pour votre jardin
          </h2>
          <p className="text-xl text-stone-600 max-w-2xl mx-auto">
            Découvrez notre sélection de plantes rares, d&apos;arbres fruitiers et d&apos;ornement cultivés avec passion dans notre pépinière.
          </p>
        </section>
        <section className="text-center py-16">
          <h2 className="text-3xl font-bold text-emerald-900 mb-4 font-serif">Nos bonsaïs & objets d&apos;art</h2>
          <p className="text-emerald-700 max-w-2xl mx-auto mb-12">
            Découvrez des pièces uniques, cultivées avec patience et passion. Chaque arbre raconte une histoire.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300">
              <div className="h-48">
                <img
                  src="https://images.unsplash.com/photo-1559133171-df1ff588e59f?q=80&w=1074&auto=format&fit=crop"
                  alt="" className="w-full h-full object-cover" />
              </div>
              <div className="p-6">
                <h3 className="font-bold text-xl mb-2 text-emerald-900">Érables du Japon</h3>
                <p className="text-emerald-600 text-sm">
                  Des couleurs flamboyantes au fil des saisons. Parfaits pour apporter de l&apos;élégance à votre jardin.
                </p>
              </div>
            </div>
            <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300">
              <div className="h-48">
                <img
                  src="https://images.unsplash.com/photo-1755412439894-eb06a908f494?q=80&w=1074&auto=format&fit=crop"
                  alt="" className="w-full h-full object-cover" />
              </div>
              <div className="p-6">
                <h3 className="font-bold text-xl mb-2 text-emerald-900">Conifères centenaires</h3>
                <p className="text-emerald-600 text-sm">
                  La force tranquille de la nature. Des pins et genévriers travaillés dans la pure tradition.
                </p>
              </div>
            </div>
            <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300">
              <div className="h-48">
                <img
                  src="https://images.unsplash.com/photo-1566567109852-0e4025816e3d?q=80&w=1170&auto=format&fit=crop"
                  alt="" className="w-full h-full object-cover" />
              </div>
              <div className="p-6">
                <h3 className="font-bold text-xl mb-2 text-emerald-900">Objets d&apos;art</h3>
                <p className="text-emerald-600 text-sm">
                  Lanternes en pierre, bassins et statues pour créer une atmosphère zen et harmonieuse.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="bg-stone-900 text-stone-400 py-8 text-center">
        <div className="max-w-6xl mx-auto">
          <p>&copy; {new Date().getFullYear()} Dragon et Phénix. Tous droits réservés.</p>
        </div>
      </footer>
    </div>
  );
}
