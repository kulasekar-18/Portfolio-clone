import { motion, useReducedMotion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { useEffect, useState } from "react";
import profile from "../assets/profile.jpg";

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const [cursor, setCursor] = useState({ x: 0, y: 0 });

  // 🔥 Cursor-follow glow (performance-safe)
  useEffect(() => {
    if (reduceMotion || window.innerWidth < 768) return;

    const move = (e) => {
      setCursor({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [reduceMotion]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center px-6 pt-28
                 bg-[#020617] overflow-hidden"
    >
      {/* Cursor Glow */}
      {!reduceMotion && (
        <div
          className="pointer-events-none fixed top-0 left-0 z-0
                     w-[420px] h-[420px] rounded-full
                     bg-red-500/10 blur-[120px]
                     transition-transform duration-300"
          style={{
            transform: `translate(${cursor.x - 210}px, ${cursor.y - 210}px)`,
          }}
        />
      )}

      {/* Background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(56,189,248,0.08),transparent_40%)]" />

      <div className="relative z-10 max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-16 items-center">

        {/* LEFT CONTENT */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <p className="text-gray-400 mb-3 text-lg tracking-wide">
            Hello, I’m
          </p>

          <h1 className="text-6xl md:text-7xl font-extrabold leading-[1.05] mb-6">
            M Kulasekar{" "}
            <span className="text-accent text-glow">Reddy</span>
          </h1>

          {/* ROLE */}
          <h2 className="text-xl md:text-2xl font-semibold mb-6
                         bg-gradient-to-r from-red-500 via-pink-500 to-purple-500
                         bg-clip-text text-transparent">
            MERN Full Stack Developer
          </h2>

          <p className="text-gray-300 text-lg md:text-xl max-w-xl mb-10 leading-relaxed">
            A passionate MERN Full Stack Developer focused on building modern web
            applications and continuously improving skills in frontend,
            backend, and database design.
          </p>

          {/* SOCIAL ICONS */}
          <div className="flex items-center gap-6 mb-12">
            {[
              { icon: FaGithub, link: "https://github.com/kulasekar-18" },
              { icon: FaLinkedin, link: "https://www.linkedin.com/in/m-kulasekar-reddy-b41956253" },
              { icon: FaEnvelope, link: "mailto:kulasekarmitta@gmail.com" },
            ].map((item, i) => (
              <a
                key={i}
                href={item.link}
                target="_blank"
                className="w-12 h-12 flex items-center justify-center
                           rounded-full bg-white/10 text-white
                           hover:bg-red-500 hover:scale-110
                           hover:shadow-[0_0_25px_rgba(239,68,68,0.6)]
                           transition"
              >
                <item.icon size={22} />
              </a>
            ))}
          </div>

          {/* CTA */}
          <a
            href="/cv.pdf"
            className="inline-block px-10 py-4 rounded-full
                       bg-gradient-to-r from-red-500 to-pink-500
                       text-white font-semibold shadow-xl
                       hover:scale-105 hover:shadow-red-500/40
                       transition"
          >
            Download CV
          </a>
        </motion.div>

        {/* RIGHT – FLOATING PROFILE IMAGE */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, x: 80 }}
          animate={{
            opacity: 1,
            x: 0,
            y: reduceMotion ? 0 : [0, -14, 0], // 🔥 Floating animation
          }}
          transition={{
            duration: 6,
            repeat: reduceMotion ? 0 : Infinity,
            ease: "easeInOut",
          }}
          className="flex justify-center"
        >
          <div className="relative">
            <div className="absolute inset-0 rounded-full border-2 border-red-500/60
                            animate-slow-pulse" />
            <div
              className="relative w-64 h-64 md:w-72 md:h-72 rounded-full p-2
                         bg-white/10 backdrop-blur-xl
                         border border-white/20
                         shadow-[0_0_80px_rgba(239,68,68,0.45)]"
            >
              <img
                src={profile}
                alt="M Kulasekar Reddy"
                className="w-full h-full rounded-full object-cover"
              />
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}