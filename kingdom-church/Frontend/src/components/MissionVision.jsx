import { useState, useEffect } from "react";

const images = [
  "https://images.unsplash.com/photo-1544829728-e5cb9eed72d3?auto=format&fit=crop&w=1600&q=80", // church interior
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80", // cross at sunrise
  "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=1600&q=80", // praying hands
];

const MissionVision = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000); // changes every 4 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center px-6">
        {/* Text Section */}
        <div>
          <h2 className="text-4xl font-bold text-gray-800 mb-6">
            Our <span className="text-yellow-600">Mission & Vision</span>
          </h2>
          <p className="text-gray-700 mb-4 leading-relaxed">
            At The Kingdom Pentecostal Church, our mission is to spread the
            Gospel and foster a community rooted in love, hope, and faith. We
            believe in uplifting lives through worship, service, and spiritual
            growth.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Our vision is to be a light in the world — building bridges of
            compassion, nurturing families, and inspiring future generations to
            follow Christ’s path.
          </p>
        </div>

        {/* Image Section with fade transition */}
        <div className="relative w-full h-80 rounded-2xl overflow-hidden shadow-lg">
          {images.map((img, index) => (
            <img
              key={index}
              src={img}
              alt="Mission visual"
              className={`absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-1000 ${
                index === current ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default MissionVision;
