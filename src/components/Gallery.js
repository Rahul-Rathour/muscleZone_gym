export function Gallery() {
  const images = [
    "https://images.unsplash.com/photo-1550345332-09e3ac987658?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1550345332-09e3ac987658?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1550345332-09e3ac987658?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?auto=format&fit=crop&w=900&q=80",
  ];

  return (
    <section className="py-20 px-6 bg-gray-50">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-extrabold">Gym Gallery</h2>
        <p className="text-gray-600 mt-3 max-w-xl mx-auto">
          A glimpse into our fitness environment, equipment, and passionate members.
        </p>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
        {images.map((src, i) => (
          <div
            key={i}
            className="group relative h-48 md:h-64 rounded-xl overflow-hidden shadow-md"
          >
            {/* Image */}
            <img
              src={src}
              alt="Gym Gallery"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition duration-500"></div>

            {/* Text Reveal */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-500">
              <span className="text-white font-semibold text-lg tracking-wide">
                FitZone Gym
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}