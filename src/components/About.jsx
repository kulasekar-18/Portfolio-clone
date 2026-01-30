import { motion } from "framer-motion";
import profile from "../assets/profile.jpg";

export default function About() {
  return (
    <section
      id="about"
      className="relative py-32 px-6 bg-gradient-to-br from-[#06283D] via-[#021B2A] to-[#020617]"
    >
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">

        {/* LEFT – IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <div className="relative">
            {/* Glow Ring */}
            <div className="absolute inset-0 rounded-full border-2 border-red-500/70
                            animate-slow-pulse" />

            {/* Image */}
            <div
              className="relative w-72 h-72 md:w-80 md:h-80 rounded-full p-2
                         bg-white/10 backdrop-blur-xl
                         border border-white/20
                         shadow-[0_0_90px_rgba(239,68,68,0.45)]"
            >
              <img
                src={profile}
                alt="M Kulasekar Reddy"
                className="w-full h-full rounded-full object-cover"
              />
            </div>
          </div>
        </motion.div>

        {/* RIGHT – CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          {/* Heading */}
          <h2 className="text-5xl md:text-6xl font-extrabold mb-6">
            About <span className="text-red-500">Me</span>
          </h2>

          {/* Subtitle */}
          <h3 className="text-xl md:text-2xl font-semibold mb-6 text-gray-200">
            MERN Full Stack Developer
          </h3>

          {/* Description */}
          <p className="text-gray-300 leading-relaxed mb-10 max-w-xl">
            A passionate MERN Full Stack Developer focused on building modern,
            responsive, and scalable web applications. I enjoy working across
            the entire development lifecycle — from crafting clean user
            interfaces to developing efficient backend logic and database
            design. I continuously improve my skills by building real-world
            projects and learning modern technologies.
          </p>

          {/* Button */}
          <a
            href="#home"
            className="inline-block px-10 py-4 rounded-full
                       bg-gradient-to-r from-red-500 to-pink-500
                       text-white font-semibold shadow-xl
                       hover:scale-105 hover:shadow-red-500/40
                       transition"
          >
            Read More
          </a>
        </motion.div>

      </div>
    </section>
  );
}