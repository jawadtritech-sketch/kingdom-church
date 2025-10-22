const Give = () => {
  return (
    <section className="bg-white text-gray-800 py-20 px-6">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-yellow-600 mb-6">
          Support Our Ministry
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto mb-10">
          Your generosity helps us continue spreading God’s word, supporting our
          community, and building a place of worship for all. Every contribution
          counts!
        </p>

        <div className="bg-gray-100 p-8 rounded-2xl shadow-md">
          <h3 className="text-2xl font-semibold text-gray-700 mb-4">
            Ways to Give
          </h3>
          <ul className="space-y-3 text-gray-600 mb-6">
            <li>🏦 Bank Transfer: 1234-56789-0001 (The Kingdom Church)</li>
            <li>📱 Easypaisa / JazzCash: 0300-1234567</li>
            <li>📍 Visit Church Office: Sundays 9 AM – 5 PM</li>
          </ul>

          <button className="bg-yellow-600 hover:bg-yellow-700 text-white px-6 py-3 rounded-xl font-semibold transition">
            Give Now
          </button>
        </div>
      </div>
    </section>
  );
};

export default Give;
