import { Menu, Bell, Heart } from 'lucide-react';
import { FlightSearchCard } from '@/app/components/FlightSearchCard';
import { FlightDealCard } from '@/app/components/FlightDealCard';
import { HotelCard } from '@/app/components/HotelCard';
import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';

export default function App() {
  const flightDeals = [
    {
      from: 'New Delhi',
      fromCode: 'DEL',
      to: 'Dubai',
      toCode: 'DXB',
      airline: 'Emirates',
      duration: '3h 30m',
      price: '₹25,999',
      departure: '10:30 AM',
      arrival: '12:00 PM'
    },
    {
      from: 'Mumbai',
      fromCode: 'BOM',
      to: 'Dubai',
      toCode: 'DXB',
      airline: 'Etihad Airways',
      duration: '3h 15m',
      price: '₹32,499',
      departure: '02:15 PM',
      arrival: '03:30 PM'
    },
    {
      from: 'Bangalore',
      fromCode: 'BLR',
      to: 'Abu Dhabi',
      toCode: 'AUH',
      airline: 'Air Arabia',
      duration: '4h 20m',
      price: '₹28,750',
      departure: '06:45 PM',
      arrival: '09:05 PM'
    }
  ];

  const hotels = [
    {
      name: 'Burj Al Arab',
      location: 'Jumeirah Beach, Dubai',
      rating: 4.9,
      reviews: '2.4k',
      price: '₹85,000',
      imageUrl: 'https://images.unsplash.com/photo-1612945666535-7b9eb0916ab9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMER1YmFpJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzY4ODIzNDY1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      name: 'Atlantis The Palm',
      location: 'Palm Jumeirah, Dubai',
      rating: 4.8,
      reviews: '3.1k',
      price: '₹62,500',
      imageUrl: 'https://images.unsplash.com/photo-1762280251209-f4c2cddeb53f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXNvcnQlMjBwb29sJTIwRHViYWklMjBwYWxtfGVufDF8fHx8MTc2ODgyMzQ2Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      name: 'Emirates Palace',
      location: 'Abu Dhabi',
      rating: 4.9,
      reviews: '1.8k',
      price: '₹72,000',
      imageUrl: 'https://images.unsplash.com/photo-1701421016474-09b19faa9f77?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBBcmFiaWFuJTIwaG90ZWx8ZW58MXx8fHwxNzY4ODIzNDY2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    }
  ];

  return (
    <div className="min-h-screen bg-black">
      {/* iPhone 16 Pro Max Container */}
      <div className="max-w-[440px] mx-auto bg-[#000000] min-h-[952px] relative overflow-hidden">
        {/* Status Bar */}
        <div className="h-12 bg-black flex items-end justify-between px-6 pb-2">
          <div className="text-white text-sm font-semibold">9:41</div>
          <div className="flex items-center gap-1">
            <div className="w-4 h-3 bg-white rounded-sm"></div>
            <div className="w-1 h-3 bg-white rounded-sm"></div>
          </div>
        </div>

        {/* Header */}
        <div className="px-5 pt-3 pb-4 flex items-center justify-between">
          <button className="w-10 h-10 rounded-full bg-[#1C1C1E] flex items-center justify-center active:opacity-70">
            <Menu className="w-5 h-5 text-white" />
          </button>
          <div className="flex items-center gap-3">
            <button className="w-10 h-10 rounded-full bg-[#1C1C1E] flex items-center justify-center active:opacity-70">
              <Heart className="w-5 h-5 text-white" />
            </button>
            <button className="w-10 h-10 rounded-full bg-[#1C1C1E] flex items-center justify-center active:opacity-70">
              <Bell className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        {/* Hero Section */}
        <div className="relative h-[240px] mx-5 rounded-3xl overflow-hidden mb-6">
          <ImageWithFallback 
            src="https://images.unsplash.com/photo-1651063820152-d3e7a27b4d2b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxEdWJhaSUyMHNreWxpbmUlMjBidXJqJTIwa2hhbGlmYSUyMHN1bnNldHxlbnwxfHx8fDE3Njg4MjM0MjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Dubai Skyline"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
          <div className="absolute bottom-6 left-6 right-6">
            <div className="text-[#D4AF37] text-sm font-medium mb-1">Discover Luxury</div>
            <h1 className="text-white font-bold text-2xl leading-tight">
              Experience the<br />Middle East
            </h1>
          </div>
        </div>

        {/* Flight Search Card */}
        <div className="px-5 mb-6">
          <FlightSearchCard />
        </div>

        {/* Flight Deals Section */}
        <div className="mb-6">
          <div className="px-5 mb-4 flex items-center justify-between">
            <h2 className="text-white font-semibold text-lg">Top Flight Deals</h2>
            <button className="text-[#D4AF37] text-sm font-medium active:opacity-70">
              View All
            </button>
          </div>
          <div className="flex gap-3 overflow-x-auto px-5 pb-2 scrollbar-hide">
            {flightDeals.map((deal, index) => (
              <FlightDealCard key={index} {...deal} />
            ))}
          </div>
        </div>

        {/* Hotels Section */}
        <div className="pb-8">
          <div className="px-5 mb-4 flex items-center justify-between">
            <h2 className="text-white font-semibold text-lg">Luxury Stays</h2>
            <button className="text-[#D4AF37] text-sm font-medium active:opacity-70">
              View All
            </button>
          </div>
          <div className="px-5 space-y-4">
            {hotels.map((hotel, index) => (
              <HotelCard key={index} {...hotel} />
            ))}
          </div>
        </div>

        {/* Bottom Spacing for iOS Home Indicator */}
        <div className="h-8"></div>
      </div>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
