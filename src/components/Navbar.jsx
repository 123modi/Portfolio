function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-black/90 backdrop-blur-md text-white flex justify-between items-center px-10 py-4 z-50 shadow-md">

      <h1 className="font-bold text-xl tracking-wide">
        MyPortfolio
      </h1>

      <div className="space-x-6 text-sm md:text-base">
        <a href="#home" className="hover:text-blue-400 transition">Home</a>
        <a href="#about" className="hover:text-blue-400 transition">About</a>
        <a href="#skills" className="hover:text-blue-400 transition">Skills</a>
        <a href="#projects" className="hover:text-blue-400 transition">Projects</a>
        <a href="#contact" className="hover:text-blue-400 transition">Contact</a>
      </div>

    </nav>
  );
}

export default Navbar;