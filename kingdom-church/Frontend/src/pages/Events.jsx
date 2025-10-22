const events = [
  {
    title: "Sunday Worship Service",
    date: "October 27, 2025",
    time: "10:00 AM – 12:00 PM",
    location: "Main Sanctuary, The Kingdom Pentecostal Church",
    image:
      "https://images.unsplash.com/photo-1530031099305-0f8a4a1c77b2?auto=format&fit=crop&w=900&q=60",
    description:
      "Join us every Sunday as we come together to worship, pray, and receive God’s word in a joyful atmosphere.",
  },
  {
    title: "Youth Fellowship Night",
    date: "November 2, 2025",
    time: "6:00 PM – 8:00 PM",
    location: "Church Hall",
    image:
      "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=900&q=60",
    description:
      "An evening of games, worship, and fellowship designed to inspire and empower our youth community.",
  },
  {
    title: "Community Outreach Drive",
    date: "November 15, 2025",
    time: "9:00 AM – 3:00 PM",
    location: "Downtown Karachi",
    image:
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=900&q=60",
    description:
      "Be a part of our mission to serve the less fortunate by volunteering for our city-wide food and clothing drive.",
  },
  {
    title: "Christmas Celebration",
    date: "December 24, 2025",
    time: "7:00 PM – 10:00 PM",
    location: "Church Grounds",
    image:
      "https://images.unsplash.com/photo-1607799279861-9fdb8bc0a44d?auto=format&fit=crop&w=900&q=60",
    description:
      "Celebrate the birth of Christ with carols, worship, and family-friendly activities filled with joy and gratitude.",
  },
];

const Events = () => {
  return (
    <section className="bg-white text-gray-800 py-20 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-yellow-600 mb-6">
          Upcoming Events
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto mb-12">
          Stay connected and join us for our upcoming services, outreach
          programs, and celebrations. Everyone is welcome!
        </p>

        <div className="grid md:grid-cols-2 gap-10">
          {events.map((event, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-2xl shadow-md hover:shadow-xl transition transform hover:-translate-y-2 overflow-hidden"
            >
              <img
                src={event.image}
                alt={event.title}
                className="h-64 w-full object-cover"
              />
              <div className="p-6 text-left">
                <h3 className="text-2xl font-semibold text-yellow-600 mb-2">
                  {event.title}
                </h3>
                <p className="text-gray-500 text-sm mb-1">
                  📅 {event.date} | 🕙 {event.time}
                </p>
                <p className="text-gray-500 text-sm mb-3">
                  📍 {event.location}
                </p>
                <p className="text-gray-600 leading-relaxed">
                  {event.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Events;
