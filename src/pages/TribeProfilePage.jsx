import React from 'react';
import { useParams, Link } from 'react-router-dom';
import Slider from 'react-slick';
import tribesData from '../data/tribes';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const TribeProfilePage = () => {
  const { id } = useParams();
  const tribe = tribesData.find(t => t.id === id);

  if (!tribe) {
    return (
      <div className="container mx-auto px-6 py-16 text-center text-xl font-semibold text-gray-700">
        <p>
          Tribe not found. Please check the URL or return to the{' '}
          <Link to="/explore" className="text-green-700 hover:underline">
            Explore Page
          </Link>.
        </p>
      </div>
    );
  }

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    autoplay: true,
    autoplaySpeed: 3000,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    appendDots: dots => (
      <div style={{ position: "relative", bottom: "-15px" }}>
        <ul style={{ margin: "0px", padding: "0px" }}>{dots}</ul>
      </div>
    ),
    customPaging: i => (
      <div
        style={{
          width: "12px",
          height: "12px",
          borderRadius: "50%",
          background: "#142c14ff",
          display: "inline-block",
          margin: "0 4px",
        }}
      ></div>
    )
  };

  const sections = [
    { title: 'History & Origin', text: tribe.history, images: tribe.historyImages || [tribe.historyImage] },
    { title: 'Customs & Traditions', text: tribe.customs, images: tribe.customsImages || [tribe.customsImage] },
    { title: 'Art & Symbols', text: tribe.art, images: tribe.artImages || [tribe.artImage] },
    { title: 'Food & Cuisine', text: tribe.food, images: tribe.foodImages || [tribe.foodImage] },
  ];

  return (
    <div className="bg-gradient-to-b from-yellow-50 to-white pb-20">
      
      <div className="w-full h-[22rem] overflow-hidden relative shadow-lg">
        <img
          src={tribe.imageUrl}
          alt={tribe.name}
          className="w-full h-full object-cover brightness-[.55]"
        />
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-b from-black/50 to-transparent">
          <h1 className="text-5xl md:text-6xl font-extrabold text-white drop-shadow-lg uppercase tracking-widest">
            {tribe.name}
          </h1>
        </div>
      </div>

      
      <div className="container mx-auto px-4 md:px-8 mt-16 space-y-20">
        {sections.map((section, index) => (
          <section
            key={index}
            className="bg-white rounded-2xl shadow-xl overflow-hidden p-6 md:p-10 transition-transform duration-300 hover:shadow-2xl hover:-translate-y-1"
          >
            
            <div className="mb-6 bg-gray-100 rounded-xl overflow-hidden flex items-center justify-center min-h-[300px]">
              {section.images.length > 1 ? (
                <Slider {...sliderSettings} className="w-full pb-6 custom-slider-dots">
                  {section.images.map((img, i) => (
                    <div key={i} className="flex items-center justify-center h-full">
                      <img
                        src={img}
                        alt={`${tribe.name} ${section.title} ${i + 1}`}
                        className="max-h-[500px] w-full object-contain"
                      />
                    </div>
                  ))}
                </Slider>
              ) : (
                <div className="flex items-center justify-center h-full">
                  <img
                    src={section.images[0]}
                    alt={`${tribe.name} ${section.title}`}
                    className="max-h-[500px] w-full object-contain"
                  />
                </div>
              )}
            </div>

            
            <div>
              <h2 className="text-3xl font-bold text-green-800 mb-4 relative inline-block">
                {section.title}
                <span className="block h-1 w-16 bg-yellow-400 mt-2 rounded-full"></span>
              </h2>
              <p className="text-gray-700 leading-relaxed text-base md:text-lg whitespace-pre-line">
                {section.text}
              </p>
            </div>
          </section>
        ))}

        
        {tribe.funFacts && (
          <section className="bg-green-50 rounded-2xl shadow-lg p-8">
            <h2 className="text-3xl font-bold text-green-900 mb-4">Fun Facts</h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
              {tribe.funFacts.map((fact, idx) => (
                <li key={idx}>{fact}</li>
              ))}
            </ul>
          </section>
        )}
      </div>

      
      <style>{`
        .custom-slider-dots .slick-dots li button:before {
          font-size: 12px;
          color: #4caf50;
          opacity: 1;
        }
        .custom-slider-dots .slick-dots li.slick-active button:before {
          color: white;
          border: 2px solid #4caf50;
          border-radius: 50%;
          background-color: #4caf50;
        }
      `}</style>
    </div>
  );
};

export default TribeProfilePage;
