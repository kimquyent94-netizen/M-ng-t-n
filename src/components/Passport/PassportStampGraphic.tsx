import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Heart, 
  Moon, 
  Flame, 
  Feather, 
  Compass, 
  Star, 
  Sword, 
  Hourglass, 
  Mail, 
  Crown, 
  Skull,
  Flower2
} from 'lucide-react';
import { PassportStamp } from '../../types';

interface PassportStampGraphicProps {
  stamp: PassportStamp;
  onClick?: () => void;
  isEditing?: boolean;
  isNew?: boolean;
}

export const PassportStampGraphic: React.FC<PassportStampGraphicProps> = ({
  stamp,
  onClick,
  isEditing = false,
  isNew = false,
}) => {
  const [animatingStamp, setAnimatingStamp] = useState(isNew);

  useEffect(() => {
    if (isNew) {
      setAnimatingStamp(true);
      const timer = setTimeout(() => setAnimatingStamp(false), 900);
      return () => clearTimeout(timer);
    }
  }, [isNew]);

  const getStampIcon = (iconName: string) => {
    const props = { className: "w-5 h-5", strokeWidth: 1.5 };
    switch (iconName) {
      case 'cherry':
      case 'flower':
        return <Flower2 {...props} />;
      case 'moon':
      case 'crescent':
        return <Moon {...props} />;
      case 'heart':
        return <Heart {...props} />;
      case 'flame':
        return <Flame {...props} />;
      case 'feather':
        return <Feather {...props} />;
      case 'compass':
        return <Compass {...props} />;
      case 'star':
        return <Star {...props} />;
      case 'sword':
        return <Sword {...props} />;
      case 'hourglass':
        return <Hourglass {...props} />;
      case 'envelope':
        return <Mail {...props} />;
      case 'royal':
      case 'crown':
      case 'dragon':
        return <Crown {...props} />;
      case 'skull':
        return <Skull {...props} />;
      case 'lotus':
      case 'butterfly':
      default:
        return <Sparkles {...props} />;
    }
  };

  const stampColor = stamp.color || '#991b1b';

  return (
    <div
      onClick={onClick}
      style={{
        left: `${stamp.x}%`,
        top: `${stamp.y}%`,
        transform: `translate(-50%, -50%) rotate(${stamp.rotation || 0}deg) scale(${stamp.scale || 1})`,
        color: stampColor,
        borderColor: stampColor,
      }}
      className={`absolute select-none cursor-pointer transition-all duration-200 hover:scale-110 active:scale-95 group ${
        isEditing ? 'ring-2 ring-amber-400 ring-offset-2 ring-offset-transparent' : ''
      } ${animatingStamp ? 'animate-stamp-impact' : ''}`}
      title={`${stamp.title} • ${stamp.locationName} (Bấm để xem câu nói tình yêu & thử đóng dấu)`}
    >
      {/* Shockwave ripple when stamping */}
      {animatingStamp && (
        <span 
          className="absolute inset-0 rounded-full animate-ping pointer-events-none opacity-75"
          style={{ backgroundColor: stampColor }}
        />
      )}

      {/* Antique Postal Rubber Stamp Graphic */}
      <div 
        className="relative w-28 h-28 rounded-full border-2 border-dashed flex flex-col items-center justify-center p-2 text-center opacity-90 hover:opacity-100 transition-opacity bg-transparent shadow-sm"
        style={{ borderColor: stampColor }}
      >
        {/* Inner concentric ring */}
        <div 
          className="absolute inset-1.5 rounded-full border border-solid opacity-70 pointer-events-none"
          style={{ borderColor: stampColor }}
        />

        {/* Top Arc Title */}
        <div className="text-[8.5px] font-black uppercase tracking-wider font-mono px-1 line-clamp-1 leading-tight">
          {stamp.title || 'MỘNG TÀN · VISA'}
        </div>

        {/* Center Icon with distressed vintage look */}
        <div className="my-1 py-0.5 flex items-center justify-center">
          {getStampIcon(stamp.icon)}
        </div>

        {/* Location Name */}
        <div className="text-[9px] font-serif-dream font-bold tracking-tight px-1 line-clamp-1">
          {stamp.locationName}
        </div>

        {/* Date stamp */}
        <div className="text-[7.5px] font-mono opacity-80 mt-0.5 tracking-tighter">
          {stamp.date || 'PASSED ✦ VISA'}
        </div>

        {/* Stamp Ink Texture Overlay */}
        <div 
          className="absolute inset-0 rounded-full mix-blend-multiply opacity-20 pointer-events-none bg-[radial-gradient(circle_at_center,_transparent_40%,_currentColor_100%)]"
        />
      </div>
    </div>
  );
};
