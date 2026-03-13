"use client";

import useEmblaCarousel from "embla-carousel-react";

const images = [
  "https://picsum.photos/800/500?1",
  "https://picsum.photos/800/500?2",
  "https://picsum.photos/800/500?3",
  "https://picsum.photos/800/500?4",
];

export default function BasicCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });

  const scrollPrev = () => {
    if (emblaApi) emblaApi.scrollPrev();
  };

  const scrollNext = () => {
    if (emblaApi) emblaApi.scrollNext();
  };

  return (
    <div className="max-w-3xl mx-auto relative">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {images.map((src, index) => (
            <div className="flex-[0_0_100%]" key={index}>
              <img src={src} className="w-full" alt="" />
            </div>
          ))}
        </div>
      </div>

      {/* Buttons */}
      <button
        onClick={scrollPrev}
        className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 text-white px-3 py-2 rounded"
      >
        Prev
      </button>

      <button
        onClick={scrollNext}
        className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 text-white px-3 py-2 rounded"
      >
        Next
      </button>
    </div>
  );
}
