import { Plane, Calendar, Users } from 'lucide-react';

export function FlightSearchCard() {
  return (
    <div className="bg-[#1C1C1E] rounded-2xl p-5 shadow-xl">
      <div className="space-y-4">
        {/* From */}
        <div className="flex items-center gap-3 pb-4 border-b border-[#2C2C2E]">
          <div className="w-10 h-10 rounded-full bg-[#2C2C2E] flex items-center justify-center">
            <Plane className="w-5 h-5 text-[#D4AF37]" />
          </div>
          <div className="flex-1">
            <div className="text-xs text-[#8E8E93] mb-1">From</div>
            <div className="text-white font-medium">New Delhi (DEL)</div>
          </div>
        </div>

        {/* To */}
        <div className="flex items-center gap-3 pb-4 border-b border-[#2C2C2E]">
          <div className="w-10 h-10 rounded-full bg-[#2C2C2E] flex items-center justify-center">
            <Plane className="w-5 h-5 text-[#D4AF37] rotate-90" />
          </div>
          <div className="flex-1">
            <div className="text-xs text-[#8E8E93] mb-1">To</div>
            <div className="text-white font-medium">Dubai (DXB)</div>
          </div>
        </div>

        {/* Date and Passengers */}
        <div className="grid grid-cols-2 gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#2C2C2E] flex items-center justify-center">
              <Calendar className="w-5 h-5 text-[#D4AF37]" />
            </div>
            <div>
              <div className="text-xs text-[#8E8E93] mb-1">Date</div>
              <div className="text-white text-sm font-medium">Feb 15</div>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#2C2C2E] flex items-center justify-center">
              <Users className="w-5 h-5 text-[#D4AF37]" />
            </div>
            <div>
              <div className="text-xs text-[#8E8E93] mb-1">Guests</div>
              <div className="text-white text-sm font-medium">2 Adults</div>
            </div>
          </div>
        </div>

        {/* Search Button */}
        <button className="w-full bg-gradient-to-r from-[#D4AF37] to-[#C9A731] text-black font-semibold py-4 rounded-xl mt-2 active:opacity-80 transition-opacity">
          Search Flights
        </button>
      </div>
    </div>
  );
}
