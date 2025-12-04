import React, { useState } from 'react';
import { AnalysisResult, AppState } from './types';
import { generateCharacterProfile } from './services/geminiService';
import Header from './components/Header';
import ImageUploader from './components/ImageUploader';
import CharacterCard from './components/CharacterCard';
import LoadingScreen from './components/LoadingScreen';
import { Palette, Clapperboard, ArrowRight, Instagram } from 'lucide-react';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [category, setCategory] = useState<'cinematic' | 'art' | null>(null);

  const handleImageSelected = async (base64: string, userName: string) => {
    if (!category) return;
    setAppState(AppState.ANALYZING);
    try {
      const { profile, generatedImage } = await generateCharacterProfile(base64, userName, category);
      setResult({
        profile,
        originalImage: base64,
        generatedImage: generatedImage
      });
      setAppState(AppState.RESULT);
    } catch (error) {
      console.error(error);
      setErrorMsg("Evrenler arası bağlantıda kopukluk oldu. Lütfen tekrar dene.");
      setAppState(AppState.ERROR);
    }
  };

  const resetApp = () => {
    setAppState(AppState.IDLE);
    setResult(null);
    setErrorMsg("");
    // We keep the category if they just want to retry, or they can click back in the uploader
  };

  const handleBackToCategory = () => {
    setCategory(null);
    setAppState(AppState.IDLE);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col font-sans selection:bg-purple-500 selection:text-white pb-6">
      {/* Background Ambience */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-900/10 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-900/10 rounded-full blur-[120px]"></div>
        <div className="absolute top-[40%] left-[50%] w-[30%] h-[30%] bg-pink-900/5 rounded-full blur-[100px] transform -translate-x-1/2"></div>
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col items-center flex-grow">
        <Header />

        <main className="w-full flex flex-col items-center justify-center mt-4 md:mt-8 px-4 mb-12">
          
          {appState === AppState.IDLE && !category && (
            <div className="w-full max-w-4xl animate-in fade-in slide-in-from-bottom-8 duration-500">
              <h2 className="text-2xl font-bold text-center mb-8 text-gray-200">Dönüşüm Türünü Seç</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Cinematic Card */}
                <button 
                  onClick={() => setCategory('cinematic')}
                  className="group relative flex flex-col items-center p-8 bg-[#151515] border border-white/10 rounded-3xl hover:border-purple-500 hover:bg-purple-900/10 transition-all duration-300 shadow-2xl hover:shadow-purple-900/20"
                >
                  <div className="p-5 rounded-full bg-purple-500/20 text-purple-400 group-hover:bg-purple-500 group-hover:text-white transition-colors mb-6">
                    <Clapperboard size={48} />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2 font-comic tracking-wide group-hover:text-purple-300">SİNEMATİK EVREN</h3>
                  <p className="text-gray-400 text-center text-sm leading-relaxed mb-6 group-hover:text-gray-300">
                    Kendini bir Marvel kahramanı, Jedi şövalyesi veya Cyberpunk karakteri olarak gör.
                  </p>
                  <div className="mt-auto flex items-center text-purple-500 font-bold text-sm uppercase tracking-wider group-hover:translate-x-1 transition-transform">
                    Seç ve Dönüş <ArrowRight size={16} className="ml-2" />
                  </div>
                </button>

                {/* Art Card */}
                <button 
                  onClick={() => setCategory('art')}
                  className="group relative flex flex-col items-center p-8 bg-[#151515] border border-white/10 rounded-3xl hover:border-blue-500 hover:bg-blue-900/10 transition-all duration-300 shadow-2xl hover:shadow-blue-900/20"
                >
                  <div className="p-5 rounded-full bg-blue-500/20 text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-colors mb-6">
                    <Palette size={48} />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2 font-comic tracking-wide group-hover:text-blue-300">SANAT ESERİ</h3>
                  <p className="text-gray-400 text-center text-sm leading-relaxed mb-6 group-hover:text-gray-300">
                    Van Gogh tablosu, Osmanlı minyatürü veya Pop Art eseri içinde yerini al.
                  </p>
                  <div className="mt-auto flex items-center text-blue-500 font-bold text-sm uppercase tracking-wider group-hover:translate-x-1 transition-transform">
                    Seç ve Dönüş <ArrowRight size={16} className="ml-2" />
                  </div>
                </button>

              </div>
            </div>
          )}

          {appState === AppState.IDLE && category && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 w-full flex flex-col items-center">
              <div className="mb-4">
                 <span className="px-4 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-bold text-gray-400 uppercase tracking-widest">
                   Seçilen Mod: <span className={category === 'cinematic' ? 'text-purple-400' : 'text-blue-400'}>{category === 'cinematic' ? 'Sinematik Evren' : 'Sanat Eseri'}</span>
                 </span>
              </div>
              <ImageUploader onImageSelected={handleImageSelected} onBack={handleBackToCategory} />
              
              <div className="mt-16 w-full max-w-4xl">
                <h3 className="text-center text-gray-500 uppercase tracking-widest text-xs font-bold mb-6">
                  {category === 'cinematic' ? 'POPÜLER FİLM TEMALARI' : 'POPÜLER SANAT AKIMLARI'}
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                   {category === 'cinematic' ? (
                     <>
                        <ModeBadge emoji="🎬" title="Film Yıldızı" />
                        <ModeBadge emoji="🦸‍♂️" title="Süper Kahraman" />
                        <ModeBadge emoji="🧙‍♂️" title="Büyücü" />
                        <ModeBadge emoji="🏎️" title="Yarışçı" />
                     </>
                   ) : (
                     <>
                        <ModeBadge emoji="🎨" title="Van Gogh" />
                        <ModeBadge emoji="🖼️" title="Rönesans" />
                        <ModeBadge emoji="🖌️" title="Minyatür" />
                        <ModeBadge emoji="🥫" title="Pop Art" />
                     </>
                   )}
                </div>
              </div>
            </div>
          )}

          {appState === AppState.ANALYZING && <LoadingScreen category={category} />}

          {appState === AppState.RESULT && result && (
            <CharacterCard 
              profile={result.profile} 
              image={result.generatedImage}
              originalImage={result.originalImage}
              category={category}
              onReset={resetApp} 
            />
          )}

          {appState === AppState.ERROR && (
            <div className="text-center p-8 bg-red-900/20 border border-red-500/30 rounded-2xl animate-in zoom-in duration-300 max-w-md">
              <span className="text-4xl block mb-4">📡⚠️</span>
              <h3 className="text-xl font-bold text-red-200 mb-2">Sinyal Kayboldu</h3>
              <p className="text-red-300 mb-6">{errorMsg}</p>
              <button 
                onClick={resetApp}
                className="px-6 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
              >
                Yeniden Dene
              </button>
            </div>
          )}
        </main>
      </div>
      
      <footer className="mt-auto py-8 text-center text-gray-500 text-xs relative z-10 w-full bg-black/40 backdrop-blur-sm border-t border-white/5">
        <div className="max-w-4xl mx-auto px-4 flex flex-col items-center space-y-3">
          <p className="font-bold text-purple-400 tracking-wider text-sm">DİJİTAL DÖNÜŞÜM TOPLULUĞU</p>
          
          <div className="flex flex-col items-center space-y-2">
            <p className="font-medium text-gray-400">
              Öğr. Gör. Nusret İbrahim Yurtsever tarafından geliştirilmiştir.
            </p>
            <a 
              href="https://www.instagram.com/nusretibrahimyurtsever/?hl=tr" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center space-x-2 text-gray-400 hover:text-pink-500 transition-colors group"
            >
              <Instagram size={18} className="group-hover:scale-110 transition-transform" />
              <span className="text-[10px] uppercase tracking-wider font-bold group-hover:underline decoration-pink-500/50 underline-offset-4">Takip Et</span>
            </a>
          </div>

          <div className="w-full max-w-md h-px bg-white/5 my-2"></div>

          <p className="text-[10px] text-gray-600 italic max-w-lg leading-relaxed">
            Uyarı: Görseller yapay zeka tarafından oluşturulmuştur. Sonuçlar temsili olup, gerçekle birebir örtüşmeyebilir ve hatalar içerebilir.
          </p>
          
          <p className="opacity-20 text-[10px] pt-2">Powered by Gemini 2.5</p>
        </div>
      </footer>
    </div>
  );
};

const ModeBadge: React.FC<{ emoji: string; title: string }> = ({ emoji, title }) => (
  <div className="p-3 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 hover:scale-105 transition-all cursor-default">
    <div className="text-2xl mb-1 grayscale hover:grayscale-0 transition-all">{emoji}</div>
    <span className="text-xs font-bold text-gray-300">{title}</span>
  </div>
);

export default App;