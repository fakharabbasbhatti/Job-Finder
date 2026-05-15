import {
  FaBars,
  FaPlay,
  FaStar,
  FaCheckCircle,
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaArrowRight,
} from "react-icons/fa";

export default function IndoorCricketClubWebsite() {
  return (
    <div className="bg-[#050816] text-white overflow-hidden">
      {/* ================= NAVBAR ================= */}
      <header className="fixed top-0 left-0 w-full z-50 border-b border-white/10 backdrop-blur-2xl bg-black/30">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-lime-400 to-green-500 flex items-center justify-center text-black font-black text-xl shadow-lg shadow-green-500/40">
              C
            </div>

            <div>
              <h1 className="text-2xl font-black tracking-wide">
                Cricket Arena
              </h1>
              <p className="text-xs text-gray-400">
                Indoor Club & Booking
              </p>
            </div>
          </div>

          <nav className="hidden lg:flex items-center gap-10 text-sm font-semibold">
            <a href="#" className="hover:text-lime-400 transition">
              Home
            </a>

            <a href="#" className="hover:text-lime-400 transition">
              About
            </a>

            <a href="#" className="hover:text-lime-400 transition">
              Booking
            </a>

            <a href="#" className="hover:text-lime-400 transition">
              Facilities
            </a>

            <a href="#" className="hover:text-lime-400 transition">
              Gallery
            </a>

            <a href="#" className="hover:text-lime-400 transition">
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-4">
            <button className="hidden md:block px-6 py-3 rounded-full bg-gradient-to-r from-lime-400 to-green-500 text-black font-bold hover:scale-105 duration-300 shadow-2xl shadow-green-500/40">
              Book Now
            </button>

            <button className="lg:hidden text-2xl">
              <FaBars />
            </button>
          </div>
        </div>
      </header>

      {/* ================= HERO ================= */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background */}
        <img
          src="https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=1800&auto=format&fit=crop"
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-black/40"></div>

        {/* Glow */}
        <div className="absolute top-40 left-10 w-[300px] h-[300px] bg-lime-500/20 blur-[120px] rounded-full"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-14 items-center pt-28">
          {/* LEFT */}
          <div>
            <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full border border-lime-400/30 bg-lime-400/10 mb-8">
              <FaStar className="text-yellow-400" />
              <span className="text-sm text-lime-300">
                Pakistan's Premium Indoor Cricket Club
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black leading-[1.1] mb-6">
              Experience The
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-lime-300 to-green-500">
                Ultimate Indoor
              </span>
              Cricket Arena
            </h1>

            <p className="text-lg text-gray-300 leading-relaxed max-w-2xl mb-10">
              Professional indoor cricket ground with premium turf, LED flood
              lights, coaching, bowling machines, tournaments, and 24/7 booking
              services.
            </p>

            <div className="flex flex-wrap gap-5">
              <button className="px-8 py-4 rounded-2xl bg-gradient-to-r from-lime-400 to-green-500 text-black font-black hover:scale-105 duration-300 shadow-2xl shadow-green-500/30 flex items-center gap-3">
                Book Match
                <FaArrowRight />
              </button>

              <button className="px-8 py-4 rounded-2xl border border-white/20 bg-white/10 backdrop-blur-xl hover:bg-white/20 duration-300 flex items-center gap-3">
                <FaPlay />
                Watch Video
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-16">
              {[
                ["24/7", "Open"],
                ["500+", "Players"],
                ["4.9", "Rating"],
              ].map((item, i) => (
                <div key={i}>
                  <h2 className="text-4xl font-black text-lime-400">
                    {item[0]}
                  </h2>

                  <p className="text-gray-400 mt-2">{item[1]}</p>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT CARD */}
          <div className="relative">
            <div className="bg-white/10 border border-white/10 backdrop-blur-2xl rounded-[40px] p-8 shadow-2xl">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-3xl font-black">
                    Quick Booking
                  </h2>

                  <p className="text-gray-400 mt-2">
                    Reserve your slot instantly
                  </p>
                </div>

                <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-lime-400 to-green-500"></div>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="text-sm text-gray-300 mb-2 block">
                    Match Duration
                  </label>

                  <select className="w-full h-14 bg-black/30 border border-white/10 rounded-2xl px-5 outline-none focus:border-lime-400">
                    <option>2 Hours - Rs. 2500</option>
                    <option>3 Hours - Rs. 3500</option>
                    <option>4 Hours - Rs. 4500</option>
                    <option>5 Hours - Rs. 5500</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-5">
                  <div>
                    <label className="text-sm text-gray-300 mb-2 block">
                      Date
                    </label>

                    <input
                      type="date"
                      className="w-full h-14 bg-black/30 border border-white/10 rounded-2xl px-5 outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-sm text-gray-300 mb-2 block">
                      Time
                    </label>

                    <input
                      type="time"
                      className="w-full h-14 bg-black/30 border border-white/10 rounded-2xl px-5 outline-none"
                    />
                  </div>
                </div>

                <div className="bg-black/30 border border-white/10 rounded-3xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-gray-400">Ground Charges</span>
                    <span className="font-bold">Rs. 3500</span>
                  </div>

                  <div className="flex items-center justify-between mb-4">
                    <span className="text-gray-400">Late Night</span>
                    <span className="font-bold">Rs. 500</span>
                  </div>

                  <div className="flex items-center justify-between mb-4">
                    <span className="text-gray-400">Transport</span>
                    <span className="font-bold">Rs. 1000</span>
                  </div>

                  <div className="border-t border-white/10 pt-4 flex items-center justify-between">
                    <span className="text-xl font-bold">Total</span>

                    <span className="text-3xl font-black text-lime-400">
                      Rs. 5000
                    </span>
                  </div>
                </div>

                <button className="w-full h-14 rounded-2xl bg-gradient-to-r from-lime-400 to-green-500 text-black font-black text-lg hover:scale-[1.02] duration-300 shadow-2xl shadow-green-500/30">
                  Confirm Booking
                </button>
              </div>
            </div>

            {/* Floating Card */}
            <div className="absolute -bottom-10 -left-10 hidden lg:flex items-center gap-5 bg-black/80 border border-white/10 backdrop-blur-xl px-6 py-5 rounded-3xl">
              <div className="w-14 h-14 rounded-2xl bg-lime-400 flex items-center justify-center text-black text-2xl">
                🏏
              </div>

              <div>
                <h3 className="font-bold text-lg">
                  Professional Coaching
                </h3>

                <p className="text-sm text-gray-400">
                  ICC Certified Trainers
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FEATURES ================= */}
      <section className="py-28 bg-[#0b1020] relative">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-green-500/10 blur-[150px] rounded-full"></div>

        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <p className="text-lime-400 font-bold tracking-[4px] uppercase mb-4">
              Why Choose Us
            </p>

            <h2 className="text-5xl md:text-6xl font-black leading-tight">
              Premium Indoor Cricket
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-lime-300 to-green-500">
                Facilities
              </span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              "LED Flood Lights",
              "Bowling Machines",
              "Premium Turf",
              "Air Conditioned Arena",
              "Practice Nets",
              "Changing Rooms",
            ].map((item, i) => (
              <div
                key={i}
                className="group bg-white/5 border border-white/10 hover:border-lime-400/40 rounded-[30px] p-8 backdrop-blur-2xl hover:-translate-y-3 duration-500"
              >
                <div className="w-20 h-20 rounded-3xl bg-gradient-to-r from-lime-400/20 to-green-500/20 flex items-center justify-center text-4xl mb-8 group-hover:scale-110 duration-300">
                  🏏
                </div>

                <h3 className="text-2xl font-black mb-4">{item}</h3>

                <p className="text-gray-400 leading-relaxed mb-6">
                  Professional level facilities designed for high-performance
                  indoor cricket experience.
                </p>

                <div className="flex items-center gap-3 text-lime-400 font-bold">
                  Explore More
                  <FaArrowRight />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="border-t border-white/10 bg-black py-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="text-3xl font-black text-lime-400">
              Cricket Arena
            </h2>

            <p className="text-gray-400 mt-3">
              Premium Indoor Cricket Booking Platform
            </p>
          </div>

          <div className="flex items-center gap-4">
            {[FaFacebookF, FaInstagram, FaYoutube].map((Icon, i) => (
              <div
                key={i}
                className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-lime-400 hover:text-black duration-300 cursor-pointer"
              >
                <Icon />
              </div>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}