import { Shield } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-white/5 py-12 px-6">
      <div className="max-w-7xl mx-auto text-center text-white/40">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Shield className="w-5 h-5" />
          <span className="font-semibold">Corpus</span>
        </div>
        <p>© 2025 Corpus. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
