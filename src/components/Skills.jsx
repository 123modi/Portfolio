function Skills() {
  const skills = [
    "HTML",
    "CSS",
    "C++",
    "JavaScript",
    "React",
    "Tailwind CSS",
    "Node.js",
    "MongoDB",
    "SQL",
    "Python",
    "Data Analytics",
  ]

  return (
    <section id="skills" className="px-10 py-24 text-center">
      <h2 className="text-4xl font-bold mb-12">
        Skills
      </h2>

      <div className="flex flex-wrap justify-center gap-5">
        {skills.map((skill, index) => (
          <div
            key={index}
            className="bg-slate-800 border border-slate-700 px-6 py-3 rounded-xl text-lg hover:bg-blue-500 transition duration-300"
          >
            {skill}
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills