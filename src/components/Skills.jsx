import { motion } from "framer-motion";
import {
  FaReact,
  FaJs,
  FaHtml5,
  FaCss3Alt,
  FaPython,
  FaDatabase,
} from "react-icons/fa";
import { SiMongodb, SiExpress, SiNodedotjs } from "react-icons/si";

const skills = [
  {
    name: "MERN Stack",
    icons: [
      { icon: SiMongodb, color: "#47A248" },
      { icon: SiExpress, color: "#ffffff" },
      { icon: FaReact, color: "#61DBFB" },
      { icon: SiNodedotjs, color: "#3C873A" },
    ],
  },
  { name: "JavaScript", icon: FaJs, color: "#F7DF1E" },
  { name: "HTML", icon: FaHtml5, color: "#E34F26" },
  { name: "CSS", icon: FaCss3Alt, color: "#1572B6" },
  { name: "Python", icon: FaPython, color: "#3776AB" },
  { name: "SQL", icon: FaDatabase, color: "#4DB33D" },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative py-32 px-6 bg-gradient-to-br from-[#06283D] via-[#021B2A] to-[#020617]"
    >
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <h2 className="text-5xl md:text-6xl font-extrabold mb-4">
            My <span className="text-red-500">Skills</span>
          </h2>
          <p className="text-gray-400">
            Core technologies I work with
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-12 place-items-center">

          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              transition={{
                type: "spring",
                stiffness: 260,
                damping: 18,
                delay: index * 0.08,
              }}
              viewport={{ once: true }}
              className="group flex flex-col items-center gap-4
                         p-8 rounded-2xl
                         bg-white/5 backdrop-blur-md
                         border border-white/10
                         hover:border-red-500/60
                         hover:shadow-[0_0_35px_rgba(239,68,68,0.35)]
                         transition"
            >
              {/* MERN Stack */}
              {skill.icons ? (
                <div
                  className="flex gap-4 text-3xl
                             group-hover:drop-shadow-[0_0_6px_rgba(239,68,68,0.6)]
                             transition"
                >
                  {skill.icons.map((item, i) => {
                    const Icon = item.icon;
                    return (
                      <Icon key={i} style={{ color: item.color }} />
                    );
                  })}
                </div>
              ) : (
                <skill.icon
                  size={40}
                  style={{ color: skill.color }}
                  className="group-hover:drop-shadow-[0_0_6px_rgba(239,68,68,0.6)]
                             transition"
                />
              )}

              <span className="text-sm font-semibold text-gray-300">
                {skill.name}
              </span>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}