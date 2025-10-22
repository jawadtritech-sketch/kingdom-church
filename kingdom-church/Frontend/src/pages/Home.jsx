import { useState, useEffect } from "react";
import Events from "./Events";
import Gallery from "../components/Gallery";
import heroimg from '../assets/heroimg.png';



const Home = () => {
  const missionImages = [
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    "https://images.unsplash.com/photo-1508780709619-79562169bc64",
    "https://images.unsplash.com/photo-1558002038-1055907df827",
  ];
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % missionImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section
        className="h-[90vh] bg-cover bg-center flex items-center justify-center text-white text-center"
        // style={{
        //   backgroundImage:
        //     "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1470&q=80')",
        // }}
        style={{
      // 2. Use the imported variable inside template literals (backticks `)
      backgroundImage: `url(${heroimg})`
    }}
      >
        <div className="bg-black/9 p-8 rounded-2xl">
          <h1 className="text-5xl font-bold mb-4 animate-fadeInUp">
            Welcome to The Kingdom Pentecostal Church
          </h1>
          <p className="text-lg max-w-2xl mx-auto animate-fadeInUp">
            A community of believers devoted to worship, prayer, and outreach.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div className="relative">
            <img
              src={missionImages[currentImage]}
              alt="Mission"
              className="rounded-2xl shadow-lg transition-all duration-700 ease-in-out w-full h-80 object-cover"
            />
          </div>
          <div>
            <h2 className="text-4xl font-bold text-yellow-600 mb-4">
              Our Mission & Vision
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Our mission is to spread the love and teachings of Jesus Christ
              through worship, fellowship, and service.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Our vision is a united community walking in faith and transforming
              lives with God’s Word.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery */}
      {/* <section className="py-20 bg-white px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-yellow-600 mb-10">
            Church Gallery
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              
              "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
              "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
              "https://images.unsplash.com/photo-1556761175-4b46a572b786",
              // "https://images.unsplash.com/photo-1508780709619-79562169bc64",
              // "https://images.unsplash.com/photo-1511632765486-a01980e01a18",
            ].map((src, i) => (
              <img
                key={i}
                src={src}
                alt="Gallery"
                className="rounded-xl shadow-md hover:scale-105 transition-transform duration-300"
              />
            ))}
          </div>
        </div>
      </section> */}
      <Gallery/>
      <Events/>
    </div>
  );
};

export default Home;
