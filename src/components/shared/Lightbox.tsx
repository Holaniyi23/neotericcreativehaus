"use client";
import { useState, useEffect, useCallback } from "react";

interface LightboxProps {
  images: string[];
  initialIndex?: number;
  isOpen: boolean;
  onClose: () => void;
}

export default function Lightbox({ images, initialIndex = 0, isOpen, onClose }: LightboxProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  useEffect(() => {
    setCurrentIndex(initialIndex);
  }, [initialIndex]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (!isOpen) return;
    if (e.key === "Escape") onClose();
    if (e.key === "ArrowLeft") setCurrentIndex((i) => (i > 0 ? i - 1 : images.length - 1));
    if (e.key === "ArrowRight") setCurrentIndex((i) => (i < images.length - 1 ? i + 1 : 0));
  }, [isOpen, images.length, onClose]);

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center" onClick={onClose}>
      <button onClick={onClose} className="absolute top-4 right-4 text-white text-3xl z-10 hover:text-[var(--color-brand-blue)]" aria-label="Close">
        &times;
      </button>
      <button
        onClick={(e) => { e.stopPropagation(); setCurrentIndex((i) => (i > 0 ? i - 1 : images.length - 1)); }}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-white text-3xl z-10 hover:text-[var(--color-brand-blue)] px-4 py-2"
        aria-label="Previous"
      >
        &#8249;
      </button>
      <div className="max-w-5xl max-h-[85vh] mx-4" onClick={(e) => e.stopPropagation()}>
        <img src={images[currentIndex]} alt={"Image " + (currentIndex + 1)} className="max-w-full max-h-[85vh] object-contain" />
        <p className="text-white text-center mt-4 text-sm">{currentIndex + 1} / {images.length}</p>
      </div>
      <button
        onClick={(e) => { e.stopPropagation(); setCurrentIndex((i) => (i < images.length - 1 ? i + 1 : 0)); }}
        className="absolute right-4 top-1/2 -translate-y-1/2 text-white text-3xl z-10 hover:text-[var(--color-brand-blue)] px-4 py-2"
        aria-label="Next"
      >
        &#8250;
      </button>
    </div>
  );
}
