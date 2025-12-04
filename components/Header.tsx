import React from 'react';
import { Clapperboard, Star } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="w-full py-8 px-4 flex flex-col items-center justify-center text-center relative z-10">
      <div className="flex items-center space-x-3 mb-3 animate-bounce">
        <Clapperboard className="text-purple-500 w-8 h-8" />
        <Star className="text-yellow-400 w-10 h-10 fill-current" />
        <Clapperboard className="text-purple-500 w-8 h-8" />
      </div>
      
      <div className="flex flex-col items-center justify-center">
        <h1 className="text-4xl md:text-6xl font-comic tracking-wider text-white drop-shadow-[0_0_15px_rgba(168,85,247,0.8)]">
          KASTAMONU <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">MULTIVERSE</span>
        </h1>
      </div>

      <p className="mt-4 text-gray-300 max-w-lg text-sm md:text-base font-medium">
        Fotoğrafını yükle, yapay zeka seni Marvel kahramanına, Hogwarts büyücüsüne veya Sanat eserine dönüştürsün!
      </p>
      <div className="mt-2 px-3 py-1 bg-white/10 rounded-full border border-white/20 text-xs text-purple-200">
        ✨ 14 Farklı Sinematik Evren & Sanat Akımı
      </div>
    </header>
  );
};

export default Header;