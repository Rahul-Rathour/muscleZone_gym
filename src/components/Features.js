export function Features() {
  const perks = [
    {
      title: "Certified Trainers",
      desc: "Train with world-class professionals who guide every rep and movement.",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-12 h-12 text-red-600"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"
            d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.5 20.25a8.25 8.25 0 1115 0v.75H4.5v-.75z"
          />
        </svg>
      ),
    },
    {
      title: "Premium Equipment",
      desc: "Experience top-tier machines and weights engineered for peak performance.",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-12 h-12 text-red-600"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"
            d="M6 6h12M6 10h12M6 14h6"
          />
        </svg>
      ),
    },
    {
      title: "Clean & Safe Environment",
      desc: "Stay focused in a sanitized, well-maintained, and motivating space.",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-12 h-12 text-red-600"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"
            d="M4.5 9.75l7.5-6 7.5 6v9a2.25 2.25 0 01-2.25 2.25h-10.5A2.25 2.25 0 014.5 18.75v-9z"
          />
        </svg>
      ),
    },
  ];

  return (
    <section className="py-20 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-extrabold mb-4">
          Why Choose <span className="text-red-600">FitZone</span>
        </h2>
        <p className="text-gray-600 max-w-xl mx-auto mb-14">
          A fitness experience crafted to elevate your performance and transform your lifestyle.
        </p>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-10">
          {perks.map((item, i) => (
            <div
              key={i}
              className="bg-white p-8 rounded-2xl shadow-md border hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
            >
              <div className="flex justify-center mb-4">{item.icon}</div>
              <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>

              {/* Decorative line */}
              <div className="mt-6 h-1 w-16 bg-red-600 mx-auto rounded-full"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}