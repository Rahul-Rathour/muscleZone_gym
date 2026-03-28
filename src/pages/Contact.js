export default function Contact() {
  return (
    <>
      {/* HERO */}
      <section className="py-24 bg-black text-white text-center px-6">
        <h1 className="text-5xl font-bold mb-4">Contact Us</h1>
        <p className="text-lg text-gray-300 max-w-2xl mx-auto">
          Reach out for memberships, coaching, competitions, or any inquiries.
        </p>
      </section>

      {/* CONTACT INFO SECTION */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10 text-center">

          {/* WHATSAPP */}
          <div className="p-6 border rounded-2xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">Phone / WhatsApp</h3>
            <p className="text-gray-600 mb-4">+91 99979 45031</p>
            <a
              href="https://wa.me/919997945031"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-green-600 text-white px-5 py-2 rounded-xl"
            >
              Message on WhatsApp
            </a>
          </div>

          {/* SOCIAL MEDIA */}
          <div className="p-6 border rounded-2xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">Social Media</h3>
            <div className="flex justify-center space-x-4 text-gray-700 text-lg">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-black"
              >
                Instagram
              </a>

              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-black"
              >
                Facebook
              </a>
            </div>
          </div>

          {/* EMAIL */}
          <div className="p-6 border rounded-2xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">Email</h3>
            <p className="text-gray-600">support@fitzone.com</p>
          </div>

        </div>
      </section>

      {/* CONTACT FORM */}
      <section className="py-20 px-6 bg-gray-50">
        <h2 className="text-4xl font-bold text-center mb-10">Send Us a Message</h2>

        <form className="max-w-xl mx-auto space-y-4">
          <input
            className="w-full border p-3 rounded-xl shadow-sm"
            placeholder="Your Name"
          />
          <input
            className="w-full border p-3 rounded-xl shadow-sm"
            placeholder="Your Email"
          />
          <textarea
            className="w-full border p-3 rounded-xl h-32 shadow-sm"
            placeholder="Message"
          ></textarea>

          <button className="w-full bg-black text-white py-3 rounded-xl text-lg">
            Send Message
          </button>
        </form>
      </section>

      {/* MAP */}
      <section className="py-20 px-6 bg-white">
        <h2 className="text-4xl font-bold text-center mb-8">Find Us on Map</h2>

        <div className="max-w-5xl mx-auto rounded-2xl overflow-hidden shadow-lg">
          <iframe
            title="gym-location"
            src="https://www.google.com/maps/embed?YOUR_EMBED_URL"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </section>
    </>
  );
}