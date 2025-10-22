const ministries = [
  {
    title: "Youth Ministry",
    image:
      "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=900&q=60",
    description:
      "Empowering young believers through fellowship, Bible study, and community events that build faith and leadership.",
  },
  {
    title: "Worship Team",
    image:
      "https://images.unsplash.com/photo-1507874457470-272b3c8d8ee2?auto=format&fit=crop&w=900&q=60",
    description:
      "Leading the congregation in heartfelt worship and praise through music, instruments, and song.",
  },
  {
    title: "Outreach Program",
    image:
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=900&q=60",
    description:
      "Extending God’s love beyond the church walls — serving the poor, helping families, and spreading the Gospel.",
  },
  {
    title: "Children’s Ministry",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=60",
    description:
      "Creating a joyful, safe space where children learn about Jesus through stories, games, and crafts.",
  },
  {
    title: "Prayer & Healing",
    image:
      "https://images.unsplash.com/photo-1558980664-10ea0c0d67d7?auto=format&fit=crop&w=900&q=60",
    description:
      "A dedicated team offering prayer support, intercession, and spiritual healing for those in need.",
  },
  {
    title: "Community Service",
    image:
      "https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=900&q=60",
    description:
      "Volunteering efforts that make a real difference — from food drives to neighborhood cleanups.",
  },
];

const Ministries = () => {
  return (
    <section className="bg-gray-50 text-gray-800 py-20 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-yellow-600 mb-6">
          Our Ministries
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto mb-12">
          The Kingdom Pentecostal Church offers a variety of ministries for all
          ages and walks of life — all rooted in love, service, and the power of
          faith.
        </p>

        <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-8">
          {ministries.map((ministry, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2 overflow-hidden"
            >
              <img
                src={ministry.image}
                alt={ministry.title}
                className="h-56 w-full object-cover"
              />
              <div className="p-6 text-left">
                <h3 className="text-xl font-semibold text-yellow-600 mb-2">
                  {ministry.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {ministry.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Ministries;
