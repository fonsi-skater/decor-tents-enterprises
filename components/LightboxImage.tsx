"use client";

import { useState } from "react";

type LightboxImageProps = {
  src: string;
  alt: string;
  className?: string;
};

export default function LightboxImage({ src, alt, className }: LightboxImageProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className={`block w-full h-full cursor-zoom-in ${className || ""}`}
        aria-label={`Enlarge image: ${alt}`}
      >
        <img src={src} alt={alt} className="w-full h-full object-cover" />
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 z-[100] bg-charcoal/95 flex items-center justify-center p-6 cursor-zoom-out"
          onClick={() => setIsOpen(false)}
        >
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Close enlarged image"
            className="absolute top-6 right-6 text-ivory font-body text-sm uppercase tracking-wider hover:text-champagne transition-colors"
          >
            Close ✕
          </button>
          <img
            src={src}
            alt={alt}
            className="max-w-full max-h-full object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}
