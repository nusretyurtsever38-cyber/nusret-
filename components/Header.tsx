import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="w-full py-8 px-4 flex flex-col items-center justify-center text-center relative z-10">
      <h2 className="text-lg md:text-2xl font-black tracking-[0.2em] text-transparent bg-clip-text bg-gradient-to-r from-gray-200 via-white to-gray-200 mb-2 drop-shadow-lg uppercase">
        DİJİTAL DÖNÜŞÜM TOPLULUĞU
      </h2>
      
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