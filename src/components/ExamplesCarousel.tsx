import { useEffect, useState, useCallback } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import { ACTIVITY_SAMPLES, type ActivitySample } from '../data/kitData';

export function ExamplesCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [slidesPerView, setSlidesPerView] = useState(3);
  const [lightboxItem, setLightboxItem] = useState<ActivitySample | null>(null);

  useEffect(() => {
    const updateSlides = () => {
      if (window.innerWidth < 640) {
        setSlidesPerView(1);
      } else if (window.innerWidth < 1024) {
        setSlidesPerView(2);
      } else {
        setSlidesPerView(3);
      }
    };

    updateSlides();
    window.addEventListener('resize', updateSlides);
    return () => window.removeEventListener('resize', updateSlides);
  }, []);

  const maxIndex = Math.max(0, ACTIVITY_SAMPLES.length - slidesPerView);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  useEffect(() => {
    if (currentIndex > maxIndex) {
      setCurrentIndex(maxIndex);
    }
  }, [currentIndex, maxIndex]);

  useEffect(() => {
    if (isPaused || lightboxItem) {
      return;
    }
    const timer = window.setInterval(() => {
      handleNext();
    }, 5000);
    return () => window.clearInterval(timer);
  }, [isPaused, lightboxItem, handleNext]);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxItem]);

  return (
    <section className="w-full bg-white pt-10 pb-8 sm:pt-12">
      {/* Section Header */}
      <div className="mx-auto max-w-3xl px-4 text-center">
        <h2 className="font-fredoka text-[36px] leading-tight font-semibold text-[#181818] sm:text-[51px]">
          Exemplos de Atividades
        </h2>
        <p className="mt-3 text-[19px] leading-relaxed font-normal text-[#1F1F1F] sm:text-[22px]">
          São <strong>5 módulos</strong> com mais de <strong>400 páginas</strong> para aprender e
          treinar letra cursiva
        </p>
      </div>

      {/* Interactive Carousel */}
      <div
        className="mx-auto mt-9 max-w-[1140px] px-4"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="relative">
          <div className="overflow-hidden rounded-xl">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{
                transform: `translateX(-${(currentIndex * 100) / slidesPerView}%)`,
              }}
            >
              {ACTIVITY_SAMPLES.map((sample) => (
                <div
                  key={sample.id}
                  className="shrink-0 px-2.5"
                  style={{ width: `${100 / slidesPerView}%` }}
                >
                  <button
                    type="button"
                    onClick={() => setLightboxItem(sample)}
                    aria-label={`Ampliar ${sample.caption}`}
                    className="group relative block w-full overflow-hidden rounded-xl border border-neutral-200 bg-neutral-50 text-left shadow-sm transition-all duration-200 hover:border-[#4CCBD4] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4CCBD4]"
                  >
                    <div className="aspect-[3/4] w-full overflow-hidden bg-white">
                      <img
                        src={sample.src}
                        alt={sample.alt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-contain p-1.5 transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="flex items-center justify-between gap-2 border-t border-neutral-100 bg-white px-3 py-2.5">
                      <span className="truncate text-xs font-medium text-neutral-700 sm:text-sm">
                        {sample.caption}
                      </span>
                      <ZoomIn
                        className="h-4 w-4 shrink-0 text-neutral-400 transition-colors group-hover:text-[#4CCBD4]"
                        aria-hidden="true"
                      />
                    </div>
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Carousel Controls */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Slide anterior"
            className="absolute top-1/2 left-1 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-neutral-200 bg-white/95 text-[#181818] shadow-md transition-colors hover:bg-[#FFF684] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181818] sm:-left-3"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Próximo slide"
            className="absolute top-1/2 right-1 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-neutral-200 bg-white/95 text-[#181818] shadow-md transition-colors hover:bg-[#FFF684] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181818] sm:-right-3"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Pagination Dots */}
        <div className="mt-5 flex items-center justify-center gap-2" role="tablist" aria-label="Slides de exemplo">
          {Array.from({ length: maxIndex + 1 }).map((_, idx) => {
            const isActive = idx === currentIndex;
            return (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Ir para posição ${idx + 1}`}
                onClick={() => setCurrentIndex(idx)}
                className={`h-2.5 rounded-full transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181818] ${
                  isActive ? 'w-7 bg-[#FF6799]' : 'w-2.5 bg-neutral-300 hover:bg-neutral-400'
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.caption}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-neutral-200 px-4 py-3">
              <p className="font-fredoka text-base font-medium text-[#181818] sm:text-lg">
                {lightboxItem.caption}
              </p>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Fechar visualização"
                className="flex h-8 w-8 items-center justify-center rounded-full text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-[#181818]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex max-h-[78vh] items-center justify-center bg-neutral-50 p-3">
              <img
                src={lightboxItem.src}
                alt={lightboxItem.alt}
                referrerPolicy="no-referrer"
                className="max-h-[72vh] w-auto rounded object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
