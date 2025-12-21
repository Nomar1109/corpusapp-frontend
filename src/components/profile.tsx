interface Profile {
  id: number;
  name: string;
  role: string;
  initials: string;
  experience: string;
  color: string;
}

interface ProfileCardProps {
  profile: Profile;
  isSelected: boolean;
  onSelect: () => void;
}

const ProfileCard: React.FC<ProfileCardProps> = ({
  profile,
  isSelected,
  onSelect,
}) => {
  return (
    <div
      onClick={onSelect}
      className="group relative bg-white/[0.03] border border-white/5 rounded-3xl p-8 cursor-pointer transition-all duration-500 hover:border-white/30 hover:-translate-y-3 hover:shadow-2xl hover:shadow-white/20"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-white/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

      <div className="relative z-10">
        <div
          className={`w-20 h-20 rounded-full bg-gradient-to-br ${profile.color} flex items-center justify-center text-2xl font-bold mb-6 group-hover:scale-110 transition-transform duration-300`}
        >
          {profile.initials}
        </div>

        <h3 className="text-xl font-bold mb-2">{profile.name}</h3>
        <p className="text-white/50 text-sm mb-4">{profile.role}</p>

        <div
          className={`overflow-hidden transition-all duration-500 ${
            isSelected ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <p className="text-white/70 text-sm leading-relaxed pt-4 border-t border-white/10">
            {profile.experience}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
