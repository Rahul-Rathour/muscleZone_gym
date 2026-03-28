export function Associations() {
  const associations = [
    {
      name: "PSO – Powerlifting Sports Organization",
      img: "https://powerliftingsportsorganization.com/wp-content/uploads/2026/02/1000868594-1024x835.jpg",
      desc: "Our athletes regularly participate in PSO competitive powerlifting events.",
    },
    {
      name: "National Fitness & Bodybuilding Events",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTHt6mAraO060OV_YXfL83T5ty0SmG89AVCA&s",
      desc: "Represented in multiple national-level bodybuilding & fitness championships.",
    },
    {
      name: "State Powerlifting Federation",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTII58QwzNmr2H-4lsHqNy_3xxEwKzXuaLtA&s",
      desc: "Strong participation in State Federation competitions and ranking events.",
    },
  ];

  return (
    <section className="py-20 px-6 bg-gray-50">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-extrabold">Associations & Achievements</h2>
        <p className="text-gray-600 mt-3 max-w-xl mx-auto">
          MuscleZone proudly connects with top-level organizations and competitions across India.
        </p>
      </div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10">
        {associations.map((assoc, i) => (
          <div
            key={i}
            className="group bg-white rounded-2xl shadow-lg border overflow-hidden hover:-translate-y-2 transition-all duration-300"
          >
            {/* Image */}
            <div className="h-48 w-full overflow-hidden">
              <img
                src={assoc.img}
                alt={assoc.name}
                className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
              />
            </div>

            {/* Text */}
            <div className="p-6">
              <h3 className="text-xl font-bold mb-2">{assoc.name}</h3>
              <p className="text-gray-600">{assoc.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}