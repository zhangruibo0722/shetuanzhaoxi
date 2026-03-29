

interface ClubCardProps {
  club: any;
  onClick: () => void;
  hasApplied: boolean;
}

export default function ClubCard({ club, onClick, hasApplied }: ClubCardProps) {
  const getClubIcon = (category: string) => {
    switch (category) {
      case 'technology': return '💻';
      case 'sports': return '⚽';
      case 'culture': return '📚';
      case 'art': return '🎨';
      case 'volunteer': return '🤝';
      case 'academic': return '📝';
      case 'social': return '👥';
      case 'entrepreneurship': return '💼';
      default: return '🏫';
    }
  };

  const getClubBackground = (category: string) => {
    switch (category) {
      case 'technology': return 'bg-gradient-to-br from-blue-500 to-cyan-500';
      case 'sports': return 'bg-gradient-to-br from-green-500 to-emerald-500';
      case 'culture': return 'bg-gradient-to-br from-purple-500 to-violet-500';
      case 'art': return 'bg-gradient-to-br from-pink-500 to-rose-500';
      case 'volunteer': return 'bg-gradient-to-br from-red-500 to-orange-500';
      case 'academic': return 'bg-gradient-to-br from-yellow-500 to-amber-500';
      case 'social': return 'bg-gradient-to-br from-orange-500 to-amber-500';
      case 'entrepreneurship': return 'bg-gradient-to-br from-indigo-500 to-purple-500';
      default: return 'bg-gradient-to-br from-indigo-500 to-purple-500';
    }
  };

  return (
    <div
      onClick={onClick}
      className="backdrop-blur-md bg-white/80 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden"
    >
      <div className={`h-32 ${getClubBackground(club.category)} flex items-center justify-center`}>
        <div className="text-white text-5xl font-bold">
          {getClubIcon(club.category)}
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">{club.name}</h3>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{club.description}</p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <span className="text-yellow-500">★</span>
            <span className="text-gray-600 text-sm">{club.ratingAvg || 4.5}</span>
          </div>
          <span className={`px-2 py-1 text-xs rounded-full ${
            hasApplied
              ? 'bg-green-100 text-green-600'
              : 'bg-gray-100 text-gray-600'
          }`}>
            {hasApplied ? '已申请' : '未申请'}
          </span>
        </div>
      </div>
    </div>
  );
}