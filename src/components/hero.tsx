import { ChevronRight } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 pt-20">
      <div className="absolute inset-0 bg-gradient-to-b from-white/5 via-transparent to-transparent"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent"></div>

      <div className="relative max-w-5xl mx-auto text-center animate-fade-in">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent leading-tight">
          Let&apos;s talk about your security.
        </h1>
        <p className="text-xl md:text-2xl text-white/60 mb-10 max-w-3xl mx-auto leading-relaxed">
          Download our app to book short-term security. Immediate protection
          without commitments.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button className="bg-white text-black px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-200 hover:shadow-2xl transition-all hover:-translate-y-1 flex items-center gap-2">
            Start Now
            <ChevronRight className="w-5 h-5" />
          </button>
          <a
            href="#team"
            className="bg-white/5 border border-white/10 px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/10 transition-all"
          >
            Meet the Team
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
