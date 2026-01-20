import { ArrowRight, Clock } from 'lucide-react';

interface FlightDealCardProps {
  from: string;
  fromCode: string;
  to: string;
  toCode: string;
  airline: string;
  duration: string;
  price: string;
  departure: string;
  arrival: string;
}

export function FlightDealCard({
  from,
  fromCode,
  to,
  toCode,
  airline,
  duration,
  price,
  departure,
  arrival
}: FlightDealCardProps) {
  return (
    <div className="bg-[#1C1C1E] rounded-2xl p-4 min-w-[280px] shadow-lg">
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-xs text-[#8E8E93] mb-1">{airline}</div>
          <div className="flex items-center gap-2">
            <span className="text-white font-semibold">{fromCode}</span>
            <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
            <span className="text-white font-semibold">{toCode}</span>
          </div>
        </div>
        <div className="text-right">
          <div className="text-[#D4AF37] font-bold text-lg">{price}</div>
          <div className="text-xs text-[#8E8E93]">per person</div>
        </div>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-[#8E8E93]">{from}</span>
          <span className="text-white font-medium">{departure}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-[#8E8E93]">{to}</span>
          <span className="text-white font-medium">{arrival}</span>
        </div>
      </div>

      <div className="flex items-center gap-2 pt-3 border-t border-[#2C2C2E]">
        <Clock className="w-4 h-4 text-[#8E8E93]" />
        <span className="text-xs text-[#8E8E93]">{duration}</span>
      </div>
    </div>
  );
}
