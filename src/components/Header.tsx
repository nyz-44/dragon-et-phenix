export default function Header() {
    return (
        <header className="bg-emerald-900 text-white shadow-md">
            <div className="max-w-7xl mx-auto p-4 md:px-0 flex justify-between items-center">
                <h1 className="text-2xl font-serif font-bold tracking-wider">
                    <a href="#" className="hover:text-emerald-100 transition-colors">Dragon et Phénix</a>
                </h1>
                <nav>
                    <ul className="hidden md:flex gap-x-8">
                        <li><a href="#" className="hover:text-emerald-100 transition-colors">Bonsaïs</a></li>
                        <li><a href="#" className="hover:text-emerald-100 transition-colors">Objets d&apos;art</a></li>
                        <li><a href="#" className="hover:text-emerald-100 transition-colors">Gîtes</a></li>
                        <li><a href="#" className="hover:text-emerald-100 transition-colors">Contact</a></li>
                    </ul>
                </nav>
            </div>
        </header>
    );
}
