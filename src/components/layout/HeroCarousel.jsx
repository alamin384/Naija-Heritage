import React, { useEffect, useState } from 'react';

const slides = [
  {
    image: '/images/hausa.jpg', 
    title: 'Roots Discovery',
    description:
      'A digital gateway to explore the rich history, vibrant traditions, and diverse cultures of Nigeria.',
    buttonText: 'Start Your Journey',
    buttonLink: '/explore',
  },
  {
    image: '/images/hausa.jpg',
    title: 'Discover Cultures',
    description:
      'Dive into the stories and customs that make each tribe unique and vibrant.',
    buttonText: 'Explore Tribes',
    buttonLink: '/explore',
  },
  {
    image: '/images/hausa.jpg',
    title: 'Join the Community',
    description:
      'Connect with others passionate about preserving and celebrating Nigeria\'s heritage.',
    buttonText: 'Join Now',
    buttonLink: '/explore',
  },
];

const HeroCarousel = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === current ? 'opacity-100 z-20' : 'opacity-0 z-10'
          }`}
        >
          {/* Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slide.image})` }}
          />
          <div className="absolute inset-0 bg-black bg-opacity-40" />

          {/* Text */}
          {index === current && (
            <div className="relative z-30 flex flex-col items-center justify-center text-center text-white px-6 h-full">
              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight mb-6 drop-shadow-lg">
                {slide.title}
              </h1>
              <p className="text-lg md:text-2xl max-w-2xl mx-auto mb-10 text-gray-200 font-light">
                {slide.description}
              </p>
              <a
                href={slide.buttonLink}
                className="bg-yellow-500 hover:bg-yellow-600 text-black text-lg font-semibold px-6 py-3 rounded-lg transition-all duration-300 shadow-md"
              >
                {slide.buttonText}
              </a>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default HeroCarousel;
