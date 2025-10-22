import { useState, useEffect } from "react";

const galleryImages = [
  "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1600&q=80", // worship
  "https://images.unsplash.com/photo-1508672019048-805c876b67e2?auto=format&fit=crop&w=1600&q=80", // church service
  "https://images.unsplash.com/photo-1529088746738-6a3e4a53a237?auto=format&fit=crop&w=1600&q=80", // prayer group
  "https://images.unsplash.com/photo-1526280760714-f9a79fc5d3ee?auto=format&fit=crop&w=1600&q=80", // bible study
];

const Gallery = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % galleryImages.length);
    }, 4000); // change every 4 seconds
    return () => clearInterval(slideInterval);
  }, []);

  return (
    <section className="relative w-full py-16 bg-white">
      <div className="text-center mb-10">
        <h2 className="text-4xl font-bold text-gray-800">
          Our <span className="text-yellow-600">Gallery</span>
        </h2>
        <p className="text-gray-600 mt-2">
          Glimpses of worship, community, and faith in action.
        </p>
      </div>

      <div className="relative w-4/5 h-[500px] mx-auto overflow-hidden">
        {galleryImages.map((img, index) => (
          <img
            key={index}
            src={img}
            alt="Church event"
            className={`absolute w-full h-full object-cover transition-opacity duration-1000 ${
              index === current ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}

        {/* Gradient overlays for a polished look */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/10"></div>
      </div>
    </section>
  );
};

export default Gallery;
