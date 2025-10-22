const Contact = () => {
  return (
    <section className="bg-gray-50 text-gray-800 py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold text-yellow-600 text-center mb-6">
          Get in Touch
        </h2>
        <p className="text-gray-600 text-center mb-12">
          Have questions or prayer requests? We’d love to hear from you.
        </p>

        <form className="grid md:grid-cols-2 gap-6 bg-white p-8 rounded-2xl shadow-md">
          <input
            type="text"
            placeholder="Your Name"
            className="p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-500"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-500"
          />
          <textarea
            placeholder="Your Message"
            rows="5"
            className="md:col-span-2 p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-500"
          ></textarea>
          <button
            type="submit"
            className="md:col-span-2 bg-yellow-600 hover:bg-yellow-700 text-white py-3 rounded-lg font-semibold transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
