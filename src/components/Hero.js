import React, { useEffect, useState } from "react";

export function Hero() {
  const slides = [
    {
      url: "https://images.unsplash.com/photo-1599058918144-1f6e1c3c25bd?auto=format&fit=crop&w=1600&q=80",
    },
    {
      url: "https://images.unsplash.com/photo-1571019613907-7217f2530d07?auto=format&fit=crop&w=1600&q=80",
    },
    {
      url: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1600&q=80",
    },
  ];

  const [current, setCurrent] = useState(0);

  // Auto-slide every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <section className="relative w-full h-[90vh] overflow-hidden">

      {/* Slider Images */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 w-full h-full bg-cover bg-center transition-opacity duration-[1200ms] ease-in-out ${
            index === current ? "opacity-100" : "opacity-0"
          }`}
          style={{ backgroundImage: `url(${slide.url})` }}
        ></div>
      ))}

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"></div>

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center h-full text-white px-6">

        <h1 className="text-5xl md:text-6xl font-extrabold drop-shadow-lg">
          Transform Your Body & Mind
        </h1>

        <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto text-gray-200 drop-shadow-md">
          Join MuscleZone and start your fitness journey with expert trainers, premium equipment,
          and the motivation you need to stay consistent.
        </p>

        {/* CTA Buttons */}
        <div className="mt-8 flex space-x-4">
          <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-xl font-semibold text-lg shadow-lg transition">
            Join Now
          </button>
          <button className="bg-white/10 border border-white text-white px-8 py-3 rounded-xl font-semibold text-lg hover:bg-white/20 transition shadow-lg">
            Learn More
          </button>
        </div>
      </div>

      {/* Dots Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-3 z-20">
        {slides.map((_, index) => (
          <div
            key={index}
            className={`h-3 w-3 rounded-full transition-all ${
              index === current ? "bg-red-500 scale-125" : "bg-white/50"
            }`}
          ></div>
        ))}
      </div>
    </section>
  );
}