import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";



export default function Carousel({ header, slides }) {
  const [current, setCurrent] = useState(0);

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="relative w-full">
        <h2 className="flex justify-center text-text-primary text-2xl font-bold py-10">
            {header}
        </h2>
      {/* Carousel wrapper */}
      <div className="relative h-56 overflow-hidden rounded-lg md:h-96">
        {slides.map((img, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              index === current ? "opacity-100" : "opacity-0"
            }`}
          >
            <img
              src={img}
              alt={`Slide ${index + 1}`}
              className="block w-full h-full object-cover"
            />
          </div>
        ))}
      </div>

      {/* Slider controls */}
      <div
        type="button"
        onClick={prevSlide}
        className="absolute top-70 left-0 z-30 flex items-center justify-center px-4 cursor-pointer group focus:outline-none"
      >
        <ChevronLeft className="w-6 h-6 text-black" />

      </div>
      <div
        type="button"
        onClick={nextSlide}
        className="absolute top-70 right-0 z-30 flex items-center justify-center px-4 cursor-pointer group focus:outline-none"
      >
        <ChevronRight className="w-8 h-8 text-black" />

      </div>
    </div>
  );
}
