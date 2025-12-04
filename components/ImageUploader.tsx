import React, { useCallback, useState, useRef } from 'react';
import { Upload, Image as ImageIcon, AlertCircle, User, ArrowLeft } from 'lucide-react';

interface ImageUploaderProps {
  onImageSelected: (base64: string, name: string) => void;
  onBack: () => void;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageSelected, onBack }) => {
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [name, setName] = useState<string>("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    setError(null);
    
    if (!name.trim()) {
      setError('Lütfen önce kahraman ismini yaz!');
      return;
    }

    if (!file.type.startsWith('image/')) {
      setError('Lütfen geçerli bir resim dosyası yükleyin (JPG, PNG).');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError('Dosya boyutu 5MB\'dan küçük olmalı.');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        onImageSelected(reader.result, name);
      }
    };
    reader.onerror = () => {
      setError('Dosya okunurken bir hata oluştu. Lütfen başka bir resim deneyin.');
    };
    reader.readAsDataURL(file);
  };

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  }, [name]); 

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
    // CRITICAL FIX: Reset the input value to allow selecting the same file again
    // if the user previously failed validation (e.g. forgot name) and tries again.
    e.target.value = '';
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="w-full max-w-md mx-auto p-4 space-y-6 relative">
      {/* Back Button */}
      <button 
        onClick={onBack}
        className="absolute -top-12 left-0 flex items-center text-gray-400 hover:text-white transition-colors"
      >
        <ArrowLeft size={18} className="mr-2" />
        Geri Dön
      </button>

      {/* Name Input Section */}
      <div className="relative group">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <User className="text-purple-400 group-focus-within:text-purple-300 transition-colors" size={20} />
        </div>
        <input
          type="text"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (error && e.target.value.trim()) setError(null);
          }}
          placeholder="Adın veya Lakabın (örn. Mert)"
          className="w-full bg-[#1a1a1a] border border-gray-700 text-white rounded-xl py-4 pl-12 pr-4 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all placeholder-gray-500 text-lg font-medium shadow-inner"
        />
        <div className="absolute -top-2 left-3 px-1 bg-[#050505] text-[10px] text-purple-400 uppercase font-bold tracking-wider">
          Kahraman Kimliği
        </div>
      </div>

      {/* Upload Area */}
      <div
        className={`relative flex flex-col items-center justify-center w-full h-72 rounded-3xl border-4 border-dashed transition-all duration-300 overflow-hidden group cursor-pointer
        ${dragActive ? 'border-purple-500 bg-purple-500/10 scale-105' : 'border-gray-700 bg-gray-900/30 hover:border-gray-500 hover:bg-gray-800/50'}`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={triggerFileInput}
      >
        <input
          ref={fileInputRef}
          type="file"
          className="hidden"
          onChange={handleChange}
          accept="image/png, image/jpeg, image/jpg, image/webp"
        />

        <div className="flex flex-col items-center justify-center space-y-4 text-center pointer-events-none p-6 z-10">
          <div className={`p-4 rounded-full bg-[#1a1a1a] transition-transform duration-300 group-hover:scale-110 shadow-lg ${dragActive ? 'text-purple-400' : 'text-gray-400'}`}>
            <Upload size={32} />
          </div>
          <div className="space-y-1">
            <p className="text-lg font-bold text-white group-hover:text-purple-300 transition-colors">
              Fotoğrafını Seç
            </p>
            <p className="text-xs text-gray-500">
              veya sürükle bırak
            </p>
          </div>
          <div className="flex items-center space-x-2 text-[10px] text-gray-500 bg-black/40 px-3 py-1.5 rounded-full border border-white/5">
            <ImageIcon size={12} />
            <span>JPG, PNG (Max 5MB)</span>
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-purple-600/10 rounded-full blur-2xl group-hover:bg-purple-600/20 transition-all duration-500"></div>
        <div className="absolute -top-10 -left-10 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl group-hover:bg-blue-500/20 transition-all duration-500"></div>
      </div>

      {error && (
        <div className="mt-4 p-3 bg-red-900/40 border border-red-500/30 rounded-lg flex items-center space-x-3 text-red-200 animate-pulse">
          <AlertCircle size={20} className="shrink-0" />
          <span className="text-sm font-medium">{error}</span>
        </div>
      )}
    </div>
  );
};

export default ImageUploader;