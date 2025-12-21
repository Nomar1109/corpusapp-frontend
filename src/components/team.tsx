import ProfileCard from "./profile.tsx";

interface Profile {
  id: number;
  name: string;
  role: string;
  initials: string;
  experience: string;
  color: string;
}

interface TeamSectionProps {
  profiles: Profile[];
  selectedProfile: number | null;
  setSelectedProfile: (id: number | null) => void;
}

const TeamSection: React.FC<TeamSectionProps> = ({
  profiles,
  selectedProfile,
  setSelectedProfile,
}) => {
  return (
    <section id="team" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Meet Our Experts
          </h2>
          <p className="text-xl text-white/50">
            Tap the profiles to learn about their experience
          </p>
        </div>

        {/* Profile Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {profiles.map((profile) => (
            <ProfileCard
              key={profile.id}
              profile={profile}
              isSelected={selectedProfile === profile.id}
              onSelect={() =>
                setSelectedProfile(
                  selectedProfile === profile.id ? null : profile.id
                )
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
