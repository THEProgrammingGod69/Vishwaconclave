import { ImageWithFallback } from '../figma/ImageWithFallback';

interface SpeakerCardProps {
  name: string;
  title: string;
  imageUrl: string;
}

export function SpeakerCard({ name, title, imageUrl }: SpeakerCardProps) {
  return (
    <div className="relative h-full group">
      <div 
        className="h-full rounded-3xl overflow-hidden transition-all duration-500 group-hover:scale-105"
        style={{
          background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '1px solid rgba(255,255,255,0.2)',
          boxShadow: '0 20px 40px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.3)'
        }}
      >
        <ImageWithFallback
          src={imageUrl}
          alt={name}
          className="w-full h-full object-cover"
        />
      </div>
      
      <div 
        className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl transition-all duration-300 group-hover:bottom-8"
        style={{
          background: 'rgba(0,0,0,0.6)',
          backdropFilter: 'blur(15px)',
          WebkitBackdropFilter: 'blur(15px)',
          border: '1px solid rgba(255,255,255,0.1)',
          boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
        }}
      >
        <h3 className="text-[#ffd700] font-semibold text-lg mb-1">{name}</h3>
        <p className="text-white/90 text-sm">{title}</p>
      </div>
    </div>
  );
}
