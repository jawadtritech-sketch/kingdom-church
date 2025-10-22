const About = () => {
  return (
    <section className="bg-white text-gray-800 py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-yellow-600 text-center mb-8">
          About Our Church
        </h2>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <img
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
            alt="Church"
            className="rounded-2xl shadow-lg"
          />
          <div>
            <h3 className="text-2xl font-semibold mb-4 text-gray-700">
              Our Story
            </h3>
            <p className="text-gray-600 leading-relaxed mb-6">
              The Kingdom Pentecostal Church was founded to bring people closer
              to God through worship, fellowship, and community service. We are
              a diverse, loving congregation united by faith in Jesus Christ.
            </p>

            <h3 className="text-2xl font-semibold mb-4 text-gray-700">
              Our Beliefs
            </h3>
            <p className="text-gray-600 leading-relaxed">
              We believe in the power of prayer, the guidance of the Holy
              Spirit, and living out God’s word in our daily lives. Together, we
              seek to impact lives, uplift spirits, and spread the message of
              salvation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
