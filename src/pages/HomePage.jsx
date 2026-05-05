import React from 'react';
import { Link } from 'react-router-dom';
import TribeCard from '../components/specific/TribeCard';
import tribesData from '../data/tribes';
import HeroCarousel from '../components/layout/HeroCarousel';

// Sample preview phrases for homepage
const languagePreviews = [
  {
    id: 'igbo',
    name: 'Igbo',
    phrases: [
      { phrase: 'Hello', translation: 'Ndewo' },
      { phrase: 'Thank you', translation: 'Dalu' },
    ],
  },
  {
    id: 'yoruba',
    name: 'Yoruba',
    phrases: [
      { phrase: 'Hello', translation: 'Bawo' },
      { phrase: 'Thank you', translation: 'Ese' },
    ],
  },
  {
    id: 'hausa',
    name: 'Hausa',
    phrases: [
      { phrase: 'Hello', translation: 'Sannu' },
      { phrase: 'Thank you', translation: 'Na gode' },
    ],
  },
];

const HomePage = () => {
  return (
    <>
      <HeroCarousel />

      {/* Proverb Banner */}
      <div className="bg-gradient-to-r from-green-700 via-yellow-500 to-red-600 py-4 text-white text-center font-semibold tracking-widest uppercase">
        “A man who does not know where the rain began to beat him cannot say where he dried his body.” – Nigerian Proverb
      </div>

      {/* Decorative Top Pattern */}
      <div className="absolute top-0 left-0 w-full h-12 bg-[url('/image/hero-bg1.png')] bg-repeat opacity-10 z-0" />

      {/* Featured Cultures Section */}
      <section className="bg-[#f9f9f4] py-20 px-6 relative z-10">
        {/* Decorative Element */}
        <div className="absolute top-0 left-0 w-full h-12 bg-[url('/image/bg-pattern.svg')] bg-repeat opacity-10 z-0" />

        <div className="max-w-7xl mx-auto text-center mb-16 relative z-10">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
            Explore Nigeria’s Rich Heritage
          </h2>
          <p className="text-lg md:text-xl text-gray-700 max-w-2xl mx-auto leading-relaxed">
            Dive into the vibrant traditions, languages, attire, and stories of Nigeria’s most iconic ethnic groups.
          </p>
        </div>

        {/* Tribe Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 max-w-7xl mx-auto relative z-10">
          {tribesData.slice(0, 3).map((tribe) => (
            <div
              key={tribe.id}
              className="transform transition duration-300 hover:scale-105 hover:shadow-2xl"
            >
              <TribeCard tribe={tribe} />
            </div>
          ))}
        </div>

        {/* Buttons Section */}
        <div className="text-center mt-20 relative z-10 space-x-4">
          <Link
            to="/explore"
            className="inline-block bg-green-700 hover:bg-green-800 text-white px-8 py-4 text-lg font-semibold rounded-xl transition-all duration-300 shadow-lg"
          >
            Explore All Tribes
          </Link>

          <Link
            to="/learn-language"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg font-semibold rounded-xl transition-all duration-300 shadow-lg"
          >
            Learn My Language
          </Link>
        </div>

        {/* Language Preview Section */}
        <div className="max-w-7xl mx-auto mt-20">
          <h3 className="text-3xl font-bold text-center mb-10">Quick Language Preview</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {languagePreviews.map((lang) => (
              <div key={lang.id} className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
                <h4 className="font-bold text-xl mb-4">{lang.name}</h4>
                <ul className="text-gray-700 space-y-2">
                  {lang.phrases.map((item, index) => (
                    <li key={index}>
                      <span className="font-semibold">{item.phrase}:</span> {item.translation}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default HomePage;
