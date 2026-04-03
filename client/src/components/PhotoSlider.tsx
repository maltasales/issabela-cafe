import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import useEmblaCarousel from 'embla-carousel-react';

const photos = [
  {
    url: 'https://lh3.googleusercontent.com/places/ANXAkqEOCCZIHu7bAedjIUqYR5iZ4JFTmSusL5S2qoIFppe_4Lh-xxE3djBM6KFHggTYjo-QSP6GPA0NpigiTJAe9KEGOY0gvgrIs04=s4800-w800-h600',
    alt: 'Café Interior'
  },
  {
    url: 'https://lh3.googleusercontent.com/place-photos/AL8-SNGElkQ_CcGCoI7m4wAGsiE0I9ddGGedMtrJbVQ-aIyoCQofACQ0GDq_FG7TkGQvK0SkITyRH9eZbIri7-AF0WDEwypVPtBPdNLtJgPbb5KfF61syhHZHn5rmDWaseA2QzNXkHByOtTwpIfVuVNCUfdIww=s4800-w800-h600',
    alt: 'Café Seating'
  },
  {
    url: 'https://lh3.googleusercontent.com/places/ANXAkqH-R2BGYajRTkNG02draZkEaFs4dD_1MVBxyRJid7_9gc52-KxN00pYvwaxRze5sUN2VVWUEM7DbOw6qFHci4BDAsn2SX0n-Oc=s4800-w800-h600',
    alt: 'Coffee Detail'
  },
  {
    url: 'https://lh3.googleusercontent.com/places/ANXAkqGXvG59OIbO-DgaWlkPPwBX0oesNvG4rQbUKXwaiPS5YJMoNr6k_P9fV-Fdi6kGJbCqOMcHedbcwqkcll7gQ8J265nK6i1YNgs=s4800-w800-h600',
    alt: 'Café Atmosphere'
  },
  {
    url: 'https://lh3.googleusercontent.com/place-photos/AL8-SNHtv4LzKOjGM3cEzJed0dbuSPwQVAyzuhX5KLZvM70CORmvCI4vvuuoNNv0wwIDgyqkT3RBjAdbAx3es2mdGR5D0au7V_CXbyVlL1NmA9kbNdaloprZi_BDUdIv_B4JUMJ4Fz2q-Nrn0XhuafcCFpsp=s4800-w800-h600',
    alt: 'Counter & Food'
  }
];

export default function PhotoSlider() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const scrollPrev = () => emblaApi && emblaApi.scrollPrev();
  const scrollNext = () => emblaApi && emblaApi.scrollNext();

  const onSelect = () => {
    if (!emblaApi) return;
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  };

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
  }, [emblaApi]);

  return (
    <section className="w-full py-16 md:py-24 bg-background">
      <div className="container mb-8">
        <div className="section-label mb-4">Gallery</div>
        <h2 className="text-4xl md:text-5xl leading-tight">
          A glimpse into Isabella Café
        </h2>
      </div>

      <div className="relative">
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex">
            {photos.map((photo, idx) => (
              <div
                key={idx}
                className="flex-[0_0_100%] md:flex-[0_0_50%] lg:flex-[0_0_33.333%] px-4"
              >
                <div className="aspect-video md:aspect-square overflow-hidden bg-muted">
                  <img
                    src={photo.url}
                    alt={photo.alt}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={scrollPrev}
          disabled={!canScrollPrev}
          className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-8 z-10 p-2 hover:bg-muted rounded-full transition-colors disabled:opacity-50"
          aria-label="Previous slide"
        >
          <ChevronLeft size={24} />
        </button>

        <button
          onClick={scrollNext}
          disabled={!canScrollNext}
          className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-8 z-10 p-2 hover:bg-muted rounded-full transition-colors disabled:opacity-50"
          aria-label="Next slide"
        >
          <ChevronRight size={24} />
        </button>
      </div>
    </section>
  );
}
