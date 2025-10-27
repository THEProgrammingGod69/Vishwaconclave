import { ImageWithFallback } from '../figma/ImageWithFallback';

interface SpeakerCardProps {
  name: string;
  title: string;
  imageUrl: string;
}

export function SpeakerCard({ name, title, imageUrl }: SpeakerCardProps) {
  return (
    <div className="h-full bg-[#2a2a2a] border border-[#4a4a4a] rounded-lg overflow-hidden hover:border-[#ffd700] transition-colors duration-300 group flex flex-col">
      <div className="aspect-[3/4] overflow-hidden bg-[#1a1a1a]">
        <ImageWithFallback
          src={imageUrl}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-4 flex-1 flex flex-col justify-start">
        <h3 className="text-[#ffd700] mb-1">{name}</h3>
        <p className="text-[#b8b8b8]">{title}</p>
      </div>
    </div>
  );
}
