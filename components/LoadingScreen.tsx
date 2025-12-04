import React, { useEffect, useState } from 'react';
    import { Zap, Palette } from 'lucide-react';
    
    interface LoadingScreenProps {
      category: 'cinematic' | 'art' | null;
    }

    const cinematicMessages = [
      "Paralel evrene kapı açılıyor...",
      "Kostüm provaları yapılıyor...",
      "Marvel stüdyoları aranıyor...",
      "CGI efektleri renderlanıyor...",
      "Matrix kodları yükleniyor...",
      "Midichlorian sayımı yapılıyor...",
      "Süper kahraman inişi çalışılıyor...",
      "Anime filtresi uygulanıyor...",
      "Kastamonu'dan Hollywood'a bağlanılıyor..."
    ];

    const artMessages = [
      "Tuval hazırlanıyor...",
      "Boya renkleri karıştırılıyor...",
      "Da Vinci'den randevu alınıyor...",
      "Van Gogh fırça darbeleri ekleniyor...",
      "Müzeye giriş yapılıyor...",
      "Rönesans dönemine ışınlanılıyor...",
      "Mona Lisa gülümsemesi ayarlanıyor...",
      "Sürrealist detaylar ekleniyor...",
      "Başyapıt oluşturuluyor..."
    ];
    
    const LoadingScreen: React.FC<LoadingScreenProps> = ({ category }) => {
      const [messageIndex, setMessageIndex] = useState(0);
      const messages = category === 'art' ? artMessages : cinematicMessages;
      const Icon = category === 'art' ? Palette : Zap;
      const accentColor = category === 'art' ? 'text-blue-400' : 'text-yellow-400';
      const gradient = category === 'art' ? 'from-blue-300 to-green-300' : 'from-purple-300 to-pink-300';
      const border = category === 'art' ? 'border-blue-500/50 shadow-[0_0_30px_rgba(59,130,246,0.5)]' : 'border-purple-500/50 shadow-[0_0_30px_rgba(168,85,247,0.5)]';
    
      useEffect(() => {
        const interval = setInterval(() => {
          setMessageIndex((prev) => (prev + 1) % messages.length);
        }, 1800);
        return () => clearInterval(interval);
      }, [messages]);
    
      return (
        <div className="flex flex-col items-center justify-center p-12 text-center space-y-8 animate-in fade-in duration-500">
          <div className="relative">
            <div className={`absolute inset-0 blur-2xl opacity-30 animate-pulse ${category === 'art' ? 'bg-blue-500' : 'bg-purple-500'}`}></div>
            <div className={`relative z-10 p-4 bg-black/40 rounded-full border ${border}`}>
               <Icon className={`w-16 h-16 ${accentColor} animate-[spin_3s_linear_infinite]`} />
            </div>
          </div>
          
          <div className="space-y-3">
            <h3 className={`text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r ${gradient}`}>
              {category === 'art' ? 'Sanat Eseri İşleniyor' : 'Dönüşüm Başladı'}
            </h3>
            <p className="text-gray-400 h-6 text-lg transition-all duration-300 transform">
              {messages[messageIndex]}
            </p>
          </div>
    
          <div className="w-64 h-2 bg-gray-900 rounded-full overflow-hidden border border-gray-700">
            <div className={`h-full w-1/3 animate-[shimmer_1.5s_infinite_linear] ${category === 'art' ? 'bg-gradient-to-r from-blue-600 via-green-500 to-blue-600' : 'bg-gradient-to-r from-purple-600 via-pink-500 to-purple-600'}`}></div>
          </div>
          
          <style>{`
            @keyframes shimmer {
              0% { transform: translateX(-100%); }
              100% { transform: translateX(300%); }
            }
          `}</style>
        </div>
      );
    };
    
    export default LoadingScreen;