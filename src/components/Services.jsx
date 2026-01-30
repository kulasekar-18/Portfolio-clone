import { motion } from "framer-motion";
import { useRef, useState } from "react";
import { FaReact, FaServer, FaDatabase, FaCode } from "react-icons/fa";

const services = [
  {
    title: "Full Stack Web Development",
    desc: "End-to-end MERN applications built with clean architecture, scalable backend logic, and modern UI.",
    icon: FaCode,
    details:
      "I build complete MERN stack applications including frontend, backend APIs, database design, authentication, and deployment-ready architecture.",
  },
  {
    title: "Frontend Development",
    desc: "Responsive and interactive interfaces using React, Tailwind CSS, and modern UI patterns.",
    icon: FaReact,
    details:
      "Pixel-perfect UI development with React, Tailwind CSS, animations, accessibility, and performance optimization.",
  },
  {
    title: "Backend & API Development",
    desc: "Secure REST APIs using Node.js and Express with authentication, validation, and best practices.",
    icon: FaServer,
    details:
      "RESTful APIs with JWT authentication, role-based access, validation, error handling, and scalable structure.",
  },
  {
    title: "Database Design & Integration",
    desc: "Well-structured MongoDB and SQL databases designed for performance and scalability.",
    icon: FaDatabase,
    details:
      "Efficient schema design, indexing, relations, and optimized queries for real-world applications.",
  },
];

export default function Services() {
  const glowRef = useRef(null);
  const [selected, setSelected] = useState(null);

  const handleMouseMove = (e) => {
    if (!glowRef.current) return;
    const rect = glowRef.current.getBoundingClientRect();
    glowRef.current.style.left = `${e.clientX - rect.width / 2}px`;
    glowRef.current.style.top = `${e.clientY - rect.height / 2}px`;
  };

  return (
    <section
      id="services"
      onMouseMove={handleMouseMove}
      className="relative py-32 px-6 bg-[#020617] overflow-hidden"
    >
      {/* Cursor Glow */}
      <div
        ref={glowRef}
        className="pointer-events-none absolute w-[320px] h-[320px]
                   rounded-full bg-red-500/10 blur-3xl transition"
      />

      <div className="relative max-w-7xl mx-auto">
        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <h2 className="text-5xl md:text-6xl font-extrabold mb-6">
            My <span className="text-red-500">Services</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto text-lg">
            What I can help you build using my full-stack development skills
          </p>
        </motion.div>

        {/* GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={index}
                onClick={() => setSelected(service)}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative p-8 rounded-3xl cursor-pointer
                           bg-[#020617]/80 backdrop-blur-xl
                           border border-white/10
                           hover:-translate-y-3 transition-all"
              >
                {/* Animated Border */}
                <div
                  className="absolute inset-0 rounded-3xl
                             bg-gradient-to-r from-red-500 via-pink-500 to-purple-500
                             opacity-0 group-hover:opacity-100
                             animate-gradient pointer-events-none"
                />
                <div className="absolute inset-[1px] rounded-3xl bg-[#020617]" />

                {/* Content */}
                <div className="relative z-10">
                  <div
                    className="w-14 h-14 rounded-xl mb-6
                               flex items-center justify-center
                               bg-red-500/10 text-red-500
                               group-hover:bg-red-500 group-hover:text-white
                               transition shadow-[0_0_30px_rgba(239,68,68,0.45)]"
                  >
                    <Icon size={26} />
                  </div>

                  <h3 className="text-xl font-semibold mb-4 text-white">
                    {service.title}
                  </h3>

                  <p className="text-gray-400 text-sm leading-relaxed">
                    {service.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* MODAL */}
      {selected && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-50 flex items-center justify-center
                     bg-black/70 backdrop-blur-lg px-6"
        >
          <motion.div
            initial={{ scale: 0.85 }}
            animate={{ scale: 1 }}
            className="bg-[#020617] rounded-3xl p-10 max-w-lg w-full
                       border border-white/10 relative"
          >
            <button
              onClick={() => setSelected(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white"
            >
              ✕
            </button>

            <h3 className="text-3xl font-bold mb-6 text-red-500">
              {selected.title}
            </h3>

            <p className="text-gray-300 leading-relaxed">
              {selected.details}
            </p>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}