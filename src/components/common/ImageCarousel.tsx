import React, { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';
import { cn } from '@/utils/cn';

interface ImageCarouselProps {
  images: Array<{
    src: string;
    alt: string;
    title: string;
    subtitle: string;
    link?: string;
  }>;
  height?: string;
  autoPlay?: boolean;
  interval?: number;
}

const CarouselDot: React.FC<{ active: boolean; onClick: () => void; index: number }> = ({ active, onClick, index }) => (
  <button
    onClick={onClick}
    className={cn(
      'w-2.5 h-2.5 rounded-full transition-all duration-300',
      active
        ? 'bg-primary-600 w-6 ring-1 ring-white'
        : 'bg-slate-300 hover:bg-slate-400'
    )}
    aria-label={`Go to slide ${index + 1}`}
  />
);

export const ImageCarousel: React.FC<ImageCarouselProps> = ({
  images,
  height = 'h-[600px] lg:h-[800px]',
  autoPlay = true,
  interval = 5000,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const [isHovered, setIsHovered] = useState(false);

  const goToSlide = useCallback((index: number) => {
    setCurrentIndex((index + images.length) % images.length);
  }, [images.length]);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  }, [images.length]);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  }, [images.length]);

  useEffect(() => {
    if (!isPlaying || isHovered) return;
    const timer = setInterval(nextSlide, interval);
    return () => clearInterval(timer);
  }, [isPlaying, isHovered, interval, nextSlide]);

  return (
    <div
      className="relative w-full overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={cn('relative w-full', height)}>
        <div
          className="absolute inset-0 w-full h-full flex items-center justify-center transition-all duration-700 ease-in-out"
          style={{
            backgroundImage: `url(${images[currentIndex].src})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
          } as React.CSSProperties}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/50 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-12 text-white">
            <div className="max-w-4xl mx-auto">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-xs font-medium uppercase tracking-wider mb-4 block">
                <span className="w-1.5 h-1.5 rounded-full bg-primary-400" />
                {images[currentIndex].title}
              </span>
              <h1 className="text-3xl lg:text-5xl font-bold text-shadow mb-4 leading-tight">
                {images[currentIndex].subtitle}
              </h1>
              {images[currentIndex].link && (
                <a
                  href={images[currentIndex].link}
                  className="px-6 py-2.5 bg-white text-slate-900 font-bold text-sm rounded-xl hover:bg-slate-100 transition-all shadow-md inline-flex items-center gap-2 group"
                >
                  Explore Now
                  <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="absolute inset-0 flex items-center justify-between px-4 lg:px-6 pt-24">
          <button
            onClick={prevSlide}
            className={cn(
              'w-10 h-10 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center hover:bg-white/30 transition-all duration-300 border border-white/10',
              'translate-x-0 hover:-translate-x-1'
            )}
            aria-label="Previous slide"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={() => setIsPlaying((p) => !p)}
            className={cn(
              'w-8 h-8 rounded-full bg-slate-900/80 backdrop-blur text-white flex items-center justify-center hover:bg-slate-900 transition-colors',
              'ml-3'
            )}
            aria-label={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? (
              <Pause className="h-3 w-3" />
            ) : (
              <Play className="h-3 w-3" />
            )}
          </button>
          <button
            onClick={nextSlide}
            className={cn(
              'w-10 h-10 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center hover:bg-white/30 transition-all duration-300 border border-white/10',
              'translate-x-0 hover:translate-x-1'
            )}
            aria-label="Next slide"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2.5 z-30">
        {images.map((_, index) => (
          <CarouselDot
            key={index}
            active={index === currentIndex}
            onClick={() => goToSlide(index)}
            index={index}
          />
        ))}
      </div>

      {isPlaying && !isHovered && (
        <div className="absolute bottom-0 left-0 w-full h-0.5 bg-white/20 overflow-hidden">
          <div
            className="h-full bg-primary-500 transition-all duration-[5000ms] ease-linear"
            style={{ width: isHovered ? 0 : 100, animationDuration: isHovered ? '0ms' : `${interval}ms` }}
          />
        </div>
      )}
    </div>
  );
};