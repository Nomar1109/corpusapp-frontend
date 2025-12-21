import React from "react";
import { Shield, Download, Menu, X } from "lucide-react";

interface NavigationProps {
  isScrolled: boolean;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
}

const Navigation: React.FC<NavigationProps> = ({
  isScrolled,
  mobileMenuOpen,
  setMobileMenuOpen,
}) => {
  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-black/80 backdrop-blur-lg border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2 text-2xl font-bold">
            <Shield className="w-7 h-7" />
            <span>CORPUS</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a
              href="#servicios"
              className="text-white/70 hover:text-white transition-colors"
            >
              Services
            </a>
            <a
              href="#team"
              className="text-white/70 hover:text-white transition-colors"
            >
              Team
            </a>
            <a
              href="#contacto"
              className="text-white/70 hover:text-white transition-colors"
            >
              Contact
            </a>
            <button className="bg-white text-black px-6 py-2.5 rounded-full font-semibold hover:bg-gray-200 transition-all hover:-translate-y-0.5 flex items-center gap-2">
              <Download className="w-4 h-4" />
              Download App
            </button>
          </div>

          <button
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pt-4 pb-6 space-y-4">
            <a
              href="#servicios"
              className="block text-white/70 hover:text-white transition-colors"
            >
              Servicios
            </a>
            <a
              href="#team"
              className="block text-white/70 hover:text-white transition-colors"
            >
              Team
            </a>
            <a
              href="#contacto"
              className="block text-white/70 hover:text-white transition-colors"
            >
              Contacto
            </a>
            <button className="w-full bg-white text-black px-6 py-2.5 rounded-full font-semibold hover:bg-gray-200 flex items-center justify-center gap-2">
              <Download className="w-4 h-4" />
              Descargar App
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
