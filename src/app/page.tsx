export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-black via-purple-950 to-blue-900 text-white font-sans">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-4 bg-black/40 backdrop-blur-md sticky top-0 z-50 border-b border-purple-500">
        <h1 className="text-2xl font-extrabold neon-text">Neon Vision</h1>
        <div className="flex gap-8 text-lg">
          <a href="#home" className="hover:text-purple-300">Home</a>
          <a href="#about" className="hover:text-purple-300">About</a>
          <a href="#services" className="hover:text-purple-300">Services</a>
          <a href="#projects" className="hover:text-purple-300">Projects</a>
          <a href="#contact" className="hover:text-purple-300">Contact</a>
        </div>
      </nav>

      {/* Home */}
      <section id="home" className="flex flex-col justify-center items-center h-screen text-center">
        <h2 className="text-6xl font-extrabold neon-glow">
          Mubashar Hassan
        </h2>
        <p className="mt-6 text-gray-300 max-w-2xl">
          Crafting futuristic digital experiences with neon creativity ⚡
        </p>
      </section>

      {/* About */}
      <section id="about" className="py-20 px-8 bg-black/40 backdrop-blur-sm">
        <h2 className="text-4xl font-bold text-center mb-12 neon-text">About Me</h2>
        <p className="text-center max-w-3xl mx-auto text-gray-300 leading-relaxed">
          I’m a passionate developer who designs <span className="text-purple-400 font-bold">futuristic websites</span>, 
          <span className="text-blue-400 font-bold"> AI-powered platforms</span>, 
          and <span className="text-purple-300 font-bold">interactive solutions</span> with a neon glow.
        </p>
      </section>

      {/* Services */}
      <section id="services" className="py-20 px-8">
        <h2 className="text-4xl font-bold text-center mb-12 neon-text">Services</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {["Futuristic Web Apps", "AI Integration", "Neon UI/UX"].map((service, i) => (
            <div key={i} className="p-6 rounded-xl border border-purple-500 bg-black/60 hover:scale-105 hover:shadow-purple-500/70 transition">
              <h3 className="text-2xl font-semibold neon-text">{service}</h3>
              <p className="mt-3 text-gray-300">
                Innovative {service.toLowerCase()} with next-gen design.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-20 px-8 bg-black/70">
        <h2 className="text-4xl font-bold text-center mb-12 neon-text">Projects</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {["Neon AI Hub", "Cyber Portfolio", "Future Dashboard"].map((project, i) => (
            <div key={i} className="p-6 rounded-xl border border-blue-500 hover:scale-105 hover:shadow-blue-500 transition">
              <h3 className="text-2xl font-semibold mb-2 neon-text">{project}</h3>
              <p className="text-gray-300">Cutting-edge {project.toLowerCase()} for futuristic users.</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 px-8 text-center bg-black/40 backdrop-blur-md">
        <h2 className="text-4xl font-bold mb-12 neon-text">Contact Me</h2>
        <div className="flex flex-col items-center gap-6">
          <a
            href="mailto:hassanmubashar101@gmail.com"
            className="neon-btn"
          >
            📧 hassanmubashar101@gmail.com
          </a>
          <a
            href="https://wa.me/923472750600"
            target="_blank"
            className="neon-btn"
          >
            💬 WhatsApp: 0347-2750600
          </a>
        </div>
      </section>
    </main>
  );
}
