function Contact() {
  return (
    <section id="contact" className="px-10 py-24 text-center bg-slate-900 text-white">
      
      <h2 className="text-4xl font-bold mb-8">
        Contact Me
      </h2>

      <p className="text-slate-300 text-lg mb-10">
        Let's connect and build something amazing together.
      </p>

      <div className="flex flex-col gap-5 items-center">

        <a
          href="mailto:bhargavimodi97@example.com"
          className="bg-blue-500 hover:bg-blue-600 transition px-6 py-3 rounded-xl text-lg"
        >
          Send Email
        </a>

        <a
          href="https://www.linkedin.com/in/bhargavi-modi-6a9b46306"
          target="_blank"
          className="bg-blue-500 hover:bg-blue-600 transition px-6 py-3 rounded-xl text-lg"
        >
          LinkedIn Profile
        </a>

        <a
          href="https://github.com/123modi/BDEMO"
          target="_blank"
          className="bg-blue-500 hover:bg-blue-600 transition px-6 py-3 rounded-xl text-lg"
        >
          GitHub Profile
        </a>

      </div>
    </section>
  )
}

export default Contact