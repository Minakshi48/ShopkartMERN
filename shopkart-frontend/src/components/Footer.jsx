export default function Footer() {
    return (
        <footer className="mt-10 bg-gradient-to-r from-white/50 to-white/30 backdrop-blur border-t border-white/50">
            <div className="container-app py-8 text-center text-sm text-gray-600">
                <p>
                    © {new Date().getFullYear()} <span className="font-semibold">Shoply</span>. Built with ❤️ using React & Tailwind.
                </p>
            </div>
        </footer>
    )
}