function Projects() {
  const projectData = [
    {
      title: "Tic Tac Toe Smart Game",
      description:
        "Developed an interactive Tic Tac Toe game with smart game logic, responsive UI, and dynamic gameplay using Python.",
    },
    {
      title: "Beverage Ordering System",
      description:
        "Built a beverage ordering application for managing orders, menu items, and customer interactions efficiently.",
    },
    {
      title: "Food Delivery Operations and Customer Analytics Dashboard",
      description:
        "Analyzed customer ordering behavior, restaurant performance, delivery efficiency, and revenue trends using data analytics.",
    },
  ]

  return (
    <section id="projects" className="px-10 py-24">
      <h2 className="text-4xl font-bold text-center mb-16">
        Projects
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        {projectData.map((project, index) => (
          <div
            key={index}
            className="bg-slate-800 p-8 rounded-2xl shadow-lg hover:scale-105 hover:bg-slate-700 transition duration-300"
          >
            <h3 className="text-3xl font-bold mb-4 text-blue-400">
              {project.title}
            </h3>

            <p className="text-slate-300 leading-7">
              {project.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects