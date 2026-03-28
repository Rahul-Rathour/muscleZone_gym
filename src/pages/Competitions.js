export default function Competitions() {
  const previousEvents = [
    {
      title: "PSO State Powerlifting Championship",
      year: "2023",
      location: "Lucknow, Uttar Pradesh",
      image: "/events/pso2023.jpg",
      participants: "15 Athletes",
    },
    {
      title: "District Deadlift Open Cup",
      year: "2022",
      location: "Kanpur, Uttar Pradesh",
      image: "/events/deadlift2022.jpg",
      participants: "10 Athletes",
    },
    {
      title: "North India Bench Press Meet",
      year: "2021",
      location: "Delhi NCR",
      image: "/events/northindia2021.jpg",
      participants: "8 Athletes",
    },
  ];

  const upcomingEvents = [
    {
      title: "PSO National Championship 2024",
      date: "15 March 2024",
      location: "Varanasi, Uttar Pradesh",
      image: "/events/pso2024.jpg",
    },
    {
      title: "Iron Warriors Power Meet",
      date: "21 April 2024",
      location: "Lucknow, Uttar Pradesh",
      image: "/events/ironwarriors2024.jpg",
    }
  ];

  return (
    <div>

      {/* HERO */}
      <section className="py-24 bg-black text-white text-center px-6">
        <h1 className="text-5xl font-bold mb-4">Competitions</h1>
        <p className="text-lg text-gray-300 max-w-3xl mx-auto">
          Explore our past glory and upcoming events as our athletes compete at
          district, state, and national-level platforms.
        </p>
      </section>

      {/* UPCOMING EVENTS */}
      <section className="py-20 bg-gray-50 px-6">
        <h2 className="text-4xl font-bold text-center mb-12">Upcoming Competitions</h2>

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
          {upcomingEvents.map((event, index) => (
            <div key={index} className="bg-white shadow-lg rounded-2xl overflow-hidden hover:shadow-2xl transition">
              
              <div
                className="h-56 bg-cover bg-center"
                style={{ backgroundImage: `url(${event.image})` }}
              ></div>

              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2">{event.title}</h3>
                <p className="text-gray-700 mb-1"><strong>Date:</strong> {event.date}</p>
                <p className="text-gray-700 mb-4"><strong>Location:</strong> {event.location}</p>

                <button className="w-full bg-black text-white py-3 rounded-xl">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PREVIOUS COMPETITIONS */}
      <section className="py-20 bg-white px-6">
        <h2 className="text-4xl font-bold text-center mb-12">Previous Competitions</h2>

        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">
          {previousEvents.map((event, index) => (
            <div key={index} className="bg-gray-100 rounded-2xl shadow hover:shadow-xl transition overflow-hidden">

              <div
                className="h-52 bg-cover bg-center"
                style={{ backgroundImage: `url(${event.image})` }}
              ></div>

              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{event.title}</h3>
                <p className="text-gray-700 mb-1"><strong>Year:</strong> {event.year}</p>
                <p className="text-gray-700 mb-1"><strong>Location:</strong> {event.location}</p>
                <p className="text-gray-700"><strong>Athletes:</strong> {event.participants}</p>
              </div>

            </div>
          ))}
        </div>
      </section>

    </div>
  );
}