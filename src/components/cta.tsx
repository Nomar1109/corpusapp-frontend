import { Download } from "lucide-react";

const CTASection = () => {
  return (
    <section className="py-32 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-transparent"></div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <h2 className="text-4xl md:text-6xl font-bold mb-6">
          Protection at your disposal
        </h2>
        <p className="text-xl text-white/60 mb-10 max-w-2xl mx-auto">
          We will evaluate your exposure, vulnerabilities and provide the next
          steps for your security.
        </p>
        <button className="bg-white text-black px-10 py-5 rounded-full font-semibold text-lg hover:bg-gray-200 hover:shadow-2xl transition-all hover:-translate-y-1 inline-flex items-center gap-3">
          <Download className="w-5 h-5" />
          Download Application
        </button>
      </div>
    </section>
  );
};

export default CTASection;
