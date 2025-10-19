"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    title: "MAKES\nYOU CURIOUS",
    subtitle:
      "Full service digital agency with a passion for performance marketing and solutions that inspire curiosity.",
    gradient: "from-stone-50 via-stone-100 to-emerald-200",
  },
  {
    title: "CREATIVE\nSOLUTIONS",
    subtitle:
      "We craft innovative digital experiences that captivate your audience and drive meaningful engagement.",
    gradient: "from-blue-50 via-blue-100 to-cyan-200",
  },
  {
    title: "DIGITAL\nEXCELLENCE",
    subtitle:
      "Transform your brand with cutting-edge technology and strategic thinking that delivers exceptional results.",
    gradient: "from-purple-50 via-purple-100 to-pink-200",
  },
];

export default function HeroBanner() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    console.log("Next slide clicked, current:", currentSlide);
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    console.log("Prev slide clicked, current:", currentSlide);
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <div className="relative w-full h-[600px] min-h-[600px] overflow-hidden">
      {/* Gradient Background with transition */}
      <div
        className={`absolute inset-0 bg-gradient-to-b ${slides[currentSlide].gradient} transition-all duration-700 ease-in-out`}
      />

      {/* Dot Pattern Overlay */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `radial-gradient(circle, #94a3b8 1px, transparent 1px)`,
          backgroundSize: "24px 24px",
          backgroundPosition: "0 0, 12px 12px",
        }}
      />

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-8 text-center">
        {/* Main Heading */}
        <div className="mb-8">
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold font-dosis uppercase tracking-wide text-slate-800 mb-4 transition-all duration-500 ease-in-out">
            {slides[currentSlide].title.split("\n").map((line, index) => (
              <span key={index}>
                {line}
                {index === 0 && <br />}
              </span>
            ))}
          </h1>

          {/* Underline */}
          <div className="w-32 h-1 bg-slate-700 mx-auto mb-8" />

          {/* Subheading */}
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto font-medium font-dosis leading-relaxed transition-all duration-500 ease-in-out">
            {slides[currentSlide].subtitle}
          </p>
        </div>

        {/* CTA Button */}
        <button className="bg-emerald-400 hover:bg-emerald-500 text-white font-bold py-4 px-8 rounded-sm uppercase tracking-wider transition-colors duration-200 shadow-lg hover:shadow-xl mb-16">
          READ MORE
        </button>

        {/* Pagination Dots */}
        <div className="flex space-x-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-200 ${
                index === currentSlide
                  ? "bg-emerald-400"
                  : "border-2 border-emerald-400 hover:bg-emerald-200"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Navigation Arrows */}
      <div className="absolute right-4 top-1/2 transform -translate-y-1/2 flex flex-col space-y-2 z-20">
        {/* Previous Arrow */}
        <button
          onClick={prevSlide}
          className="bg-emerald-400/80 hover:bg-emerald-500/90 text-white p-3 transition-all duration-200 backdrop-blur-sm shadow-lg hover:shadow-xl active:scale-95"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Next Arrow */}
        <button
          onClick={nextSlide}
          className="bg-emerald-400/80 hover:bg-emerald-500/90 text-white p-3 transition-all duration-200 backdrop-blur-sm shadow-lg hover:shadow-xl active:scale-95"
          aria-label="Next slide"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
