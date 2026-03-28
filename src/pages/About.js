export default function About() {
  return (
    <div>

      {/* ---- HERO ---- */}
      <section className="py-24 bg-black text-white text-center px-6">
        <h1 className="text-5xl font-bold mb-4">About Us</h1>
        <p className="text-lg text-gray-300 max-w-3xl mx-auto">
          Led by national-level athlete Sunny Saxena, our gym is committed to building 
          champions and cultivating a stronger community.
        </p>
      </section>

      {/* ---- ATHLETE PROFILE ---- */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

          {/* Sunny Photo */}
          <div className="w-full h-96 bg-gray-300 rounded-2xl shadow-lg"></div>

          {/* Details */}
          <div>
            <h2 className="text-4xl font-bold mb-4">Sunny Saxena</h2>
            <p className="text-lg text-gray-700 mb-6">
              Sunny Saxena is a national-level powerlifter and the founder of our gym. 
              With over a decade of competitive experience, he has guided athletes into 
              state, national, and PSO-level championships.
            </p>

            <ul className="space-y-3 text-gray-700">
              <li>• National-Level Powerlifter</li>
              <li>• PSO & Strength Training Specialist</li>
              <li>• 10+ Years of Coaching</li>
              <li>• 200+ Athletes Trained</li>
            </ul>
          </div>

        </div>
      </section>

      {/* ---- CERTIFICATIONS & AWARDS ---- */}
      <section className="py-20 px-6 bg-white">
        <h2 className="text-4xl font-bold text-center mb-12">Certifications & Awards</h2>

        <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8">
          {[
            { title: "National Powerlifting Champion", img: "/certs/award1.jpg" },
            { title: "PSO Certified Coach", img: "/certs/cert1.jpg" },
            { title: "Strength & Conditioning Certification", img: "/certs/cert2.jpg" },
            { title: "Multiple State-Level Medals", img: "/certs/award2.jpg" },
          ].map((item, i) => (
            <div key={i} className="bg-gray-100 p-4 rounded-2xl shadow hover:shadow-xl transition">
              <div
                className="h-40 bg-cover bg-center rounded-xl mb-4"
                style={{ backgroundImage: `url(${item.img})` }}
              ></div>
              <h3 className="text-center font-semibold text-lg">{item.title}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* ---- MISSION SECTION ---- */}
      <section className="py-20 bg-gray-900 text-white px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Our Mission</h2>
          <p className="text-lg text-gray-300 leading-relaxed">
            To build disciplined, strong, and competition-ready athletes by providing
            top-tier training, mentorship, and an environment of excellence.
          </p>
        </div>
      </section>

      {/* ---- VISION SECTION ---- */}
      <section className="py-20 bg-gray-50 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Our Vision</h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            To become one of India’s strongest athlete-producing hubs and empower
            aspiring competitors to shine at state, national, and international stages.
          </p>
        </div>
      </section>

    </div>
  );
}