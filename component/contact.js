export default function Contact() {
  return (
    <footer className="bg-green-950 text-white px-8 py-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Bagian Map */}
        <div className="w-full">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3951.967137092818!2d112.55844427605471!3d-7.898502192124421!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e78812478f403e5%3A0xa805a315d73ec6ae!2sPesantren%20Islam%20Al-Irsyad%20Tengaran%207%20Kota%20Batu%20(PIAT7)!5e0!3m2!1sen!2sid!4v1754561640479!5m2!1sen!2sid"
            allowFullScreen=""
            loading="lazy"
            className="w-full h-[300px] md:h-[400px] rounded-lg shadow-lg border-2 border-green-700"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>

        {/* Bagian Form */}
        <div>
          <h2 className="text-3xl font-semibold mb-6">Hubungi Kami</h2>
          <form className="flex flex-col gap-5">
            <div>
              <label className="block text-sm mb-2">Full Name</label>
              <input
                type="text"
                placeholder="Alex Barbar"
                className="w-full p-3 rounded-lg border border-green-700 text-white focus:outline-none focus:border-green-500"
              />
            </div>
            <div>
              <label className="block text-sm mb-2">Phone Number</label>
              <input
                type="text"
                placeholder="+6212345678910"
                className="w-full p-3 rounded-lg border border-green-700 text-white focus:outline-none focus:border-green-500"
              />
            </div>
            <div>
              <label className="block text-sm mb-2">Email</label>
              <input
                type="email"
                placeholder="AlexBarbar@gmail.com"
                className="w-full p-3 rounded-lg border border-green-700 text-white focus:outline-none focus:border-green-500"
              />
            </div>
            <button
              type="submit"
              className="bg-green-700 hover:bg-green-800 transition-colors duration-300 rounded-lg py-3 font-semibold"
            >
              Kirim
            </button>
          </form>
        </div>
      </div>

      {/* Garis Pemisah */}
      <div className="border-t border-gray-700 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center">
        <p className="text-sm text-gray-400">
          © {new Date().getFullYear()} Pesantren Islam Al-Irsyad Tengaran 7 Kota
          Batu. All rights reserved.
        </p>
        <div className="flex gap-5 mt-4 md:mt-0">
          <a href="#" className="hover:text-green-500">
            Facebook
          </a>
          <a href="#" className="hover:text-green-500">
            Instagram
          </a>
          <a href="#" className="hover:text-green-500">
            YouTube
          </a>
        </div>
      </div>
    </footer>
  );
}
