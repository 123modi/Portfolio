function Hero() {
  return (
    <section
      id="home"
      className="text-center pt-36 px-5 pb-28 bg-slate-950 text-white"
    >
      <h1 className="text-6xl md:text-7xl font-bold mb-6">
        Hi, I'm Bhargavi Modi
      </h1>

      <p className="text-2xl text-slate-300 mb-10">
        Developer & Data Analytics Enthusiast
      </p>

      <div className="flex justify-center gap-6 flex-wrap">

        {/* GitHub */}
        <a
          href="https://github.com/123modi/BDEMO"
          target="_blank"
          className="bg-indigo-500 hover:bg-indigo-600 text-white px-6 py-3 rounded-xl text-lg transition"
        >
          GitHub
        </a>

        {/* LinkedIn */}
        <a
          href="https://www.linkedin.com/in/bhargavi-modi-6a9b46306"
          target="_blank"
          className="bg-sky-500 hover:bg-sky-600 text-white px-6 py-3 rounded-xl text-lg transition"
        >
          LinkedIn
        </a>

        {/* Resume */}
        <a
          href="/resume.pdf"
          download
          className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 rounded-xl text-lg transition"
        >
          Download Resume
        </a>

      </div>
    </section>
  );
}

export default Hero;