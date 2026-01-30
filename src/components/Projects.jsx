import { motion } from "framer-motion";
import parking from "../assets/projects/parking.png";
import weather from "../assets/projects/weather.png";
import ecommerce from "../assets/projects/ecommerce.png";

const projects = [
  {
    title: "Vehicle Parking Management System",
    description:
      "A full-stack MERN application to manage parking slots, vehicle entries, and admin control efficiently.",
    image: parking,
    github: "https://github.com/yourusername/parking-system",
    live: "https://your-live-link.com",
  },
  {
    title: "Weather Application",
    description:
      "A modern weather app that fetches real-time weather data using APIs and displays forecasts cleanly.",
    image: weather,
    github: "https://github.com/yourusername/weather-app",
    live: "https://your-live-link.com",
  },
  {
    title: "E-Commerce Web Application",
    description:
      "A responsive e-commerce platform with product listings, cart functionality, and modern UI design.",
    image: ecommerce,
    github: "https://github.com/yourusername/ecommerce-app",
    live: "https://your-live-link.com",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative py-32 px-6 bg-gradient-to-br from-[#06283D] via-[#021B2A] to-[#020617]"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <h2 className="text-5xl md:text-6xl font-extrabold">
            Latest <span className="text-red-500">Projects</span>
          </h2>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative rounded-3xl overflow-hidden
                         border-2 border-red-500/50
                         hover:shadow-[0_0_60px_rgba(239,68,68,0.45)]
                         transition"
            >
              {/* Image */}
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-[420px] object-cover
                           group-hover:scale-110 transition duration-700"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/65" />

              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-6">
                <h3 className="text-2xl font-bold mb-3 text-white">
                  {project.title}
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Buttons */}
                <div className="flex gap-4 opacity-0 group-hover:opacity-100 transition">
                  <a
                    href={project.github}
                    target="_blank"
                    className="px-5 py-2 rounded-full
                               border border-white/30
                               text-sm text-white
                               hover:bg-white hover:text-black
                               transition"
                  >
                    GitHub
                  </a>
                  <a
                    href={project.live}
                    target="_blank"
                    className="px-5 py-2 rounded-full
                               bg-red-500 text-sm text-white
                               hover:bg-red-600 transition"
                  >
                    Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}