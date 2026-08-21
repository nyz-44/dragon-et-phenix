export default function Footer() {
    return (
        <footer className="bg-stone-900 text-stone-100">
            <div className="max-w-7xl mx-auto py-8 text-center">
                <p>&copy; {new Date().getFullYear()} Dragon et Phénix. Tous droits réservés.</p>
            </div>
        </footer>
    );
}
