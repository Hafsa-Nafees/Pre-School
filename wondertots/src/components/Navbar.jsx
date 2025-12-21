export default function Navbar() {
    return (
        <nav className="w-full px-6 py-4 flex justify-between items-center bg-transparent shadow sticky top-0 z-50">
            <h1 className="text-xl font-bold text-pink-600">
                WonderTots
            </h1>

            <a
                href="#contact"
                className="bg-primary text-white px-4 py-2 rounded-full"
            >
                Contact
            </a>
        </nav>
    );
}
