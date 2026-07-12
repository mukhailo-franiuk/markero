"use client";

import { useState } from "react";

interface ProductGalleryProps {
  images: Array<{ id: string; url: string; isMain: boolean }>;
  title: string;
}

export default function ProductGallery({ images, title }: ProductGalleryProps) {
  // Знаходимо дефолтне головне фото, або беремо перше в масиві
  const mainPhoto = images.find((img) => img.isMain)?.url || images[0]?.url || null;
  const [activeImage, setActiveImage] = useState<string | null>(mainPhoto);

  return (
    <div className="space-y-4">
      {/* ВЕЛИКЕ ГОЛОВНЕ ФОТО */}
      <div className="w-full aspect-square bg-white border border-gray-150/60 rounded-3xl flex items-center justify-center overflow-hidden p-6 shadow-xs group">
        {activeImage ? (
          <img
            src={activeImage}
            alt={title}
            className="w-full h-full object-contain group-hover:scale-102 transition duration-300 animate-in fade-in"
          />
        ) : (
          <span className="text-6xl select-none">📦</span>
        )}
      </div>

      {/* СТРИП ЕЛЕМЕНТІВ ГАЛЕРЕЇ (Якщо фотографій більше ніж одна) */}
      {images.length > 1 && (
        <div className="flex gap-3 overflow-x-auto scrollbar-none pb-1">
          {images.map((img) => {
            const isSelected = activeImage === img.url;
            return (
              <button
                key={img.id}
                type="button"
                onClick={() => setActiveImage(img.url)}
                className={`w-16 h-16 rounded-xl border-2 bg-white overflow-hidden flex-shrink-0 transition active:scale-95 ${
                  isSelected ? "border-blue-600 shadow-sm" : "border-gray-200/60 hover:border-gray-400"
                }`}
              >
                <img src={img.url} alt="" className="w-full h-full object-cover" />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
