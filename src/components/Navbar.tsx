import { Mail } from 'lucide-react';

export function Navbar() {
  const handleScroll = (e: React.MouseEvent) => {
    e.preventDefault();

    const section = document.querySelector('#contact');
    section?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-emerald-600 to-teal-600">
      <div className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <h1 className="text-xl sm:text-2xl font-bold text-white">
            Daniele Simões
          </h1>

          <a
            href="#contact"
            onClick={handleScroll}
            className="flex items-center gap-2 bg-white text-emerald-600 px-5 py-2 rounded-full font-semibold hover:bg-emerald-50 transition-colors"
          >
            <Mail size={18} />
            Contato
          </a>
        </div>
      </div>
    </nav>
  );
}
