import Link from "next/link";

export default function Header() {
    return (
        <header className="bg-emerald-900 text-white shadow-md">
            <div className="max-w-7xl mx-auto p-4 md:px-0 flex justify-between items-center">
                <h1 className="text-2xl font-serif font-bold tracking-wider">
                    <Link href="/" className="hover:text-emerald-100 transition-colors">Dragon et Phénix</Link>
                </h1>
                <nav>
                    <ul className="hidden md:flex gap-x-8">
                        <li><Link href="#" className="hover:text-emerald-100 transition-colors">Bonsaïs</Link></li>
                        <li><Link href="#" className="hover:text-emerald-100 transition-colors">Objets d&apos;art</Link></li>
                        <li><Link href="#" className="hover:text-emerald-100 transition-colors">Gîtes</Link></li>
                        <li><Link href="/contact" className="hover:text-emerald-100 transition-colors">Contact</Link></li>
                    </ul>
                </nav>
            </div>
        </header>
    );
}
