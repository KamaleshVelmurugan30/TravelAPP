import { Star, MapPin } from 'lucide-react';
import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';

interface HotelCardProps {
  name: string;
  location: string;
  rating: number;
  reviews: string;
  price: string;
  imageUrl: string;
}

export function HotelCard({
  name,
  location,
  rating,
  reviews,
  price,
  imageUrl
}: HotelCardProps) {
  return (
    <div className="bg-[#1C1C1E] rounded-2xl overflow-hidden shadow-lg">
      <div className="relative h-44">
        <ImageWithFallback 
          src={imageUrl} 
          alt={name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1">
          <Star className="w-3.5 h-3.5 text-[#D4AF37] fill-[#D4AF37]" />
          <span className="text-white text-xs font-semibold">{rating}</span>
        </div>
      </div>

      <div className="p-4">
        <h3 className="text-white font-semibold text-base mb-1">{name}</h3>
        <div className="flex items-center gap-1 mb-3">
          <MapPin className="w-3.5 h-3.5 text-[#8E8E93]" />
          <span className="text-xs text-[#8E8E93]">{location}</span>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-[#2C2C2E]">
          <div>
            <div className="text-[#D4AF37] font-bold text-lg">{price}</div>
            <div className="text-xs text-[#8E8E93]">per night</div>
          </div>
          <div className="text-xs text-[#8E8E93]">{reviews} reviews</div>
        </div>
      </div>
    </div>
  );
}
