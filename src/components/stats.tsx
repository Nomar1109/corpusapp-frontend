import { Users, Globe, Award, Star } from "lucide-react";
import { LucideIcon } from "lucide-react";

interface Stat {
  icon: LucideIcon;
  value: string;
  label: string;
}

interface StatCardProps {
  stat: Stat;
}

const StatCard: React.FC<StatCardProps> = ({ stat }) => {
  const Icon = stat.icon;

  return (
    <div className="text-center group">
      {/* Icono */}
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/10 border border-white/20 mb-4 group-hover:scale-110 transition-transform duration-300">
        <Icon className="w-8 h-8 text-white" />
      </div>

      {/* Valor */}
      <h4 className="text-5xl font-bold text-white mb-2">{stat.value}</h4>

      {/* Label */}
      <p className="text-white/60 text-lg">{stat.label}</p>
    </div>
  );
};

interface StatsSectionProps {
  stats?: Stat[];
}

const StatsSection: React.FC<StatsSectionProps> = ({ stats }) => {
  // Default data
  const defaultStats = stats || [
    { icon: Users, value: "500+", label: "Protected Clients" },
    { icon: Globe, value: "50+", label: "Countries of Operation" },
    { icon: Award, value: "24/7", label: "Availability" },
    { icon: Star, value: "4.9", label: "Average Rating" },
  ];

  return (
    <section className="py-24 px-6 bg-white/[0.02]">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
          Trusted by Global Leaders
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {defaultStats.map((stat, index) => (
            <StatCard key={index} stat={stat} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
