export function Champions() {
  const athletes = [
    {
      name: "Sunny Saxena",
      title: "National Level Powerlifter",
      img: "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=900&q=80",
      achievements: ["National Medalist", "PSO Competitor", "Strength Coach"],
    },
    {
      name: "Rohit Verma",
      title: "State Champion Bodybuilder",
      img: "https://images.unsplash.com/photo-1600180758890-6d7a5f97bd7b?auto=format&fit=crop&w=900&q=80",
      achievements: ["State Gold Winner", "Muscle Mania Finalist"],
    },
    {
      name: "Aman Gupta",
      title: "Powerlifting Athlete",
      img: "https://images.unsplash.com/photo-1605296867694-3a4ac5a81ff4?auto=format&fit=crop&w=900&q=80",
      achievements: ["Deadlift Specialist", "PSO Participant"],
    },
  ];

  return (
    <section className="py-20 px-6 bg-white">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-extrabold">Our Champions</h2>
        <p className="text-gray-600 mt-3 max-w-xl mx-auto">
          Meet the athletes who inspire, lead, and represent FitZone in national and state competitions.
        </p>
      </div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10">
        {athletes.map((athlete, i) => (
          <div
            key={i}
            className="group bg-white p-6 rounded-2xl shadow-xl border hover:-translate-y-2 transition-all duration-300"
          >
            <div className="h-56 w-full overflow-hidden rounded-xl mb-5">
              <img
                src={athlete.img}
                alt={athlete.name}
                className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
              />
            </div>
            <h3 className="text-2xl font-bold">{athlete.name}</h3>
            <p className="text-red-600 font-semibold mb-4">{athlete.title}</p>

            <ul className="space-y-2 text-gray-700">
              {athlete.achievements.map((ach, index) => (
                <li key={index} className="flex items-center gap-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-5 h-5 text-red-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  {ach}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}