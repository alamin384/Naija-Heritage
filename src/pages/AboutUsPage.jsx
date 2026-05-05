
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const AboutUsPage = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Message sent:', form);
    setSubmitted(true);

    setTimeout(() => {
      setForm({ name: '', email: '', message: '' });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <div className="bg-gradient-to-b from-gray-50 to-gray-100 py-16 min-h-screen-minus-header-footer">
      <div className="container mx-auto px-6">
       
        <div className="relative h-60 md:h-80 w-full mb-10 rounded-xl overflow-hidden shadow-lg">
          <img
            src="https://images.unsplash.com/photo-1609020138783-fc7bb1899d0e?auto=format&fit=crop&w=1600&q=80"
            alt="Cultural pattern"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
            <h1 className="text-white text-4xl md:text-5xl font-bold">Our Story</h1>
          </div>
        </div>

        
        <h2 className="text-3xl md:text-4xl font-extrabold text-center text-gray-800 mb-6">
          About Naija Heritage
        </h2>

        <div className="bg-white p-8 md:p-10 rounded-2xl shadow-2xl max-w-5xl mx-auto text-lg leading-relaxed text-gray-700 space-y-6">
          <p>
            <strong>Naija Heritage</strong> is more than a website — it's a digital cultural revival. Born from a deep passion for heritage and a commitment to identity, this platform is dedicated to reconnecting Nigerians with the diverse and vibrant traditions that shape who we are.
          </p>
          <p>
            Created by <strong>Al-Amin Ibrahim</strong>, a student of Lincoln University College, this site was built as a capstone project for the BIT 6163 React.js course. But beyond the academic framework, Roots Discovery stands as a personal mission — to preserve culture, amplify ancestral stories, and make heritage exciting and relevant to a modern generation.
          </p>
          <p>
            Whether you're part of the diaspora seeking reconnection or a curious youth wanting to learn about your roots, here you'll find a welcoming guide to the customs, languages, arts, and festivals of Nigeria’s rich tribal communities.
          </p>
          <p className="font-semibold text-gray-800">
            My goal is simple: to make exploring Nigerian culture easy, beautiful, and unforgettable.
          </p>
        </div>

      
        <div className="mt-20 max-w-4xl mx-auto bg-white p-10 rounded-2xl shadow-xl flex flex-col md:flex-row gap-8 items-center">
          <img
            src="images/founder-placeholder.jpg"
            alt="Founder Al-Amin Ibrahim"
            className="w-40 h-40 md:w-48 md:h-48 rounded-full object-cover border-4 border-green-600"
          />
          <div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Al-Amin Ibrahim</h3>
            <p className="text-gray-600 text-base">
              Founder of Naija Heritage (Roots Discovery) & student of Lincoln University College. With a passion for cultural preservation and creative storytelling, Al-Amin brings a modern voice to ancestral heritage and youth identity across Nigeria.
            </p>
          </div>
        </div>

        
        <div className="mt-20 max-w-6xl mx-auto">
          <h3 className="text-2xl font-bold text-center text-gray-800 mb-10">Meet the Team</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Nee Jin",
                role: "Content Curator",
                img: "https://randomuser.me/api/portraits/women/44.jpg"
              },
              {
                name: "Daniel Okafor",
                role: "Assistant Frontend Developer",
                img: "https://randomuser.me/api/portraits/men/46.jpg"
              },
              {
                name: "Vanessa Eve",
                role: "Cultural Researcher",
                img: "https://randomuser.me/api/portraits/women/50.jpg"
              }
            ].map((member, i) => (
              <div key={i} className="bg-white p-6 rounded-xl shadow-md text-center">
                <img src={member.img} alt={member.name} className="w-24 h-24 mx-auto rounded-full mb-4 object-cover" />
                <h4 className="text-lg font-semibold text-gray-800">{member.name}</h4>
                <p className="text-sm text-gray-500">{member.role}</p>
              </div>
            ))}
          </div>
        </div>

       
        <div className="mt-20 text-center">
          <h4 className="text-2xl font-semibold text-gray-800 mb-4">Ready to Explore?</h4>
          <p className="text-gray-600 mb-6">Dive into the culture, language, and traditions of Nigeria’s many tribes.</p>
          <Link
            to="/explore"
            className="inline-block bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-lg transition"
          >
            Explore Tribes
          </Link>
        </div>

        <div className="mt-20 max-w-3xl mx-auto bg-white p-8 md:p-10 rounded-2xl shadow-xl">
          <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">Have a Question or Message?</h3>

          {submitted ? (
            <div className="text-center text-green-600 font-semibold">
              Thank you for your message! We'll get back to you shortly.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block mb-1 text-gray-700 font-medium">Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  placeholder="Your full name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block mb-1 text-gray-700 font-medium">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block mb-1 text-gray-700 font-medium">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  value={form.message}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  placeholder="Ask a cultural question, give feedback, or say hello..."
                />
              </div>

              <button
                type="submit"
                disabled={submitted}
                className={`w-full ${
                  submitted ? 'bg-gray-400 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700'
                } text-white font-semibold py-2 rounded-lg transition`}
              >
                {submitted ? 'Message Sent' : 'Send Message'}
              </button>
            </form>
          )}

          <div className="text-center mt-6 text-sm text-gray-500">
            Or email us directly at{' '}
            <a
              href="mailto:roots@discovery.ng"
              className="text-green-600 font-semibold hover:underline"
            >
              roots@discovery.ng
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUsPage;
