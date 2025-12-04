import React, { useState } from 'react';
import { CharacterProfile } from '../types';
import { Sword, Brain, Sparkles, Dna, Download, Share2, RefreshCw, Feather, Lightbulb, Heart, PenTool } from 'lucide-react';

interface CharacterCardProps {
  profile: CharacterProfile;
  image: string; // This is now the GENERATED image
  originalImage: string;
  category: 'cinematic' | 'art' | null;
  onReset: () => void;
}

const StatBar: React.FC<{ label: string; value: number; icon: React.ReactNode; color: string }> = ({ label, value, icon, color }) => (
  <div className="flex items-center space-x-3 mb-3">
    <div className={`p-2 rounded-lg bg-black/40 border border-white/5 ${color}`}>
      {icon}
    </div>
    <div className="flex-1">
      <div className="flex justify-between text-xs uppercase font-bold tracking-wider mb-1.5 text-gray-300">
        <span>{label}</span>
        <span className={`${color}`}>{value}/100</span>
      </div>
      <div className="h-2.5 w-full bg-black/60 rounded-full overflow-hidden border border-white/5">
        <div 
          className="h-full rounded-full transition-all duration-1000 ease-out shadow-[0_0_10px_currentColor]"
          style={{ width: `${value}%`, backgroundColor: 'currentColor' }}
        >
          <div className={`w-full h-full ${color.replace('text-', 'bg-')} opacity-80`}></div>
        </div>
      </div>
    </div>
  </div>
);

const CharacterCard: React.FC<CharacterCardProps> = ({ profile, image, originalImage, category, onReset }) => {
  const [showOriginal, setShowOriginal] = useState(false);

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = image;
    link.download = `${profile.name.replace(/\s+/g, '_')}_Kastamonu_Multiverse.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Configure stats display based on category
  const isArt = category === 'art';
  
  const statsConfig = {
    strength: {
      label: isArt ? 'Ahenk' : 'Kuvvet (STR)',
      icon: isArt ? <Feather size={18} className="text-pink-400" /> : <Sword size={18} className="text-red-400" />,
      color: isArt ? 'text-pink-500' : 'text-red-500'
    },
    intelligence: {
      label: isArt ? 'Yaratıcılık' : 'Zeka (INT)',
      icon: isArt ? <Lightbulb size={18} className="text-yellow-400" /> : <Brain size={18} className="text-blue-400" />,
      color: isArt ? 'text-yellow-500' : 'text-blue-500'
    },
    charisma: {
      label: isArt ? 'Duygu' : 'Karizma (CHA)',
      icon: isArt ? <Heart size={18} className="text-red-400" /> : <Sparkles size={18} className="text-yellow-400" />,
      color: 'text-red-500' // Using red/pink tones for emotion
    },
    luck: {
      label: isArt ? 'Teknik' : 'Şans (LUCK)',
      icon: isArt ? <PenTool size={18} className="text-blue-400" /> : <Dna size={18} className="text-green-400" />,
      color: isArt ? 'text-blue-500' : 'text-green-500'
    }
  };

  return (
    <div className="flex flex-col items-center animate-in fade-in zoom-in duration-700 w-full max-w-4xl mx-auto pb-10">
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full bg-[#121212] p-6 rounded-[2rem] border border-white/10 shadow-2xl relative overflow-hidden">
        
        {/* Background Ambience */}
        <div className={`absolute top-0 right-0 w-96 h-96 rounded-full blur-[100px] pointer-events-none ${isArt ? 'bg-blue-600/20' : 'bg-purple-600/20'}`}></div>
        <div className={`absolute bottom-0 left-0 w-96 h-96 rounded-full blur-[100px] pointer-events-none ${isArt ? 'bg-green-600/10' : 'bg-blue-600/10'}`}></div>

        {/* Left Side: Visuals */}
        <div className="flex flex-col space-y-4">
            <div 
              className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden shadow-2xl border-2 border-white/10 group cursor-pointer"
              onMouseEnter={() => setShowOriginal(true)}
              onMouseLeave={() => setShowOriginal(false)}
              onClick={() => setShowOriginal(!showOriginal)}
            >
              <img 
                src={showOriginal ? originalImage : image} 
                alt="Character" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              
              <div className="absolute top-4 right-4 px-3 py-1 bg-black/60 backdrop-blur-md rounded-full border border-white/20 text-xs font-bold text-white uppercase tracking-wider">
                {profile.theme}
              </div>

              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/70 to-transparent p-6 pt-20">
                <h2 className="text-3xl font-bold font-comic text-white leading-none mb-1 drop-shadow-lg">{profile.name}</h2>
                <p className={`${isArt ? 'text-blue-300' : 'text-purple-300'} font-semibold tracking-wide uppercase text-sm`}>{profile.title}</p>
              </div>

              {/* Hover hint */}
              <div className="absolute top-4 left-4 bg-black/50 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-[10px] text-white font-bold">ORİJİNALİ GÖR</span>
              </div>
            </div>
            
            <p className="text-center text-xs text-gray-500">
              *Fotoğrafın üzerine basılı tutarak orijinal halini görebilirsin.
            </p>
        </div>

        {/* Right Side: Stats & Bio */}
        <div className="flex flex-col justify-center space-y-6 p-4">
          
          <div className="space-y-4">
            <h3 className={`text-xl font-bold text-white border-l-4 pl-3 ${isArt ? 'border-blue-500' : 'border-purple-500'}`}>Biyografi</h3>
            <p className="text-gray-300 leading-relaxed italic text-lg">
              "{profile.description}"
            </p>
          </div>

          <div className="bg-white/5 rounded-2xl p-6 border border-white/5 space-y-2">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">
              {isArt ? 'Sanatsal Değerler' : 'Güç Seviyesi'}
            </h3>
            <StatBar 
              label={statsConfig.strength.label} 
              value={profile.stats.strength} 
              icon={statsConfig.strength.icon}
              color={statsConfig.strength.color}
            />
            <StatBar 
              label={statsConfig.intelligence.label} 
              value={profile.stats.intelligence} 
              icon={statsConfig.intelligence.icon}
              color={statsConfig.intelligence.color}
            />
            <StatBar 
              label={statsConfig.charisma.label} 
              value={profile.stats.charisma} 
              icon={statsConfig.charisma.icon}
              color={statsConfig.charisma.color}
            />
            <StatBar 
              label={statsConfig.luck.label} 
              value={profile.stats.luck} 
              icon={statsConfig.luck.icon}
              color={statsConfig.luck.color}
            />
          </div>

          <div className={`p-5 rounded-2xl border relative overflow-hidden ${isArt ? 'bg-gradient-to-r from-blue-900/40 to-green-900/40 border-blue-500/30' : 'bg-gradient-to-r from-purple-900/40 to-blue-900/40 border-purple-500/30'}`}>
            <div className={`absolute -right-4 -top-4 rotate-12 ${isArt ? 'text-blue-500/10' : 'text-purple-500/10'}`}>
               <Sparkles size={100} />
            </div>
            <div className="relative z-10">
              <div className={`text-xs uppercase font-bold tracking-widest mb-2 ${isArt ? 'text-blue-400' : 'text-purple-400'}`}>
                {isArt ? 'Eserin Ruhu' : 'Özel Yetenek'}
              </div>
              <div className="text-lg font-bold text-white">{profile.specialAbility}</div>
            </div>
          </div>

          <div className="flex space-x-3 pt-4">
            <button 
              onClick={onReset}
              className="flex-1 py-4 bg-white text-black font-bold rounded-xl hover:bg-gray-200 transition-colors shadow-lg flex items-center justify-center space-x-2 group"
            >
              <RefreshCw size={20} className="group-hover:rotate-180 transition-transform duration-500"/>
              <span>Tekrar Dönüştür</span>
            </button>
            <button 
              onClick={handleDownload}
              className="px-6 py-4 bg-gray-800 text-white font-bold rounded-xl hover:bg-gray-700 hover:text-purple-300 transition-colors border border-gray-700 flex items-center justify-center"
              title="Görseli İndir"
            >
              <Download size={20} />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default CharacterCard;