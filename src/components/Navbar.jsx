import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaBars, FaTimes, FaDownload } from "react-icons/fa";

const links = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      links.forEach((link) => {
        const section = document.querySelector(link.href);
        if (!section) return;

        const rect = section.getBoundingClientRect();
        if (rect.top <= 120 && rect.bottom >= 120) {
          setActive(link.href.replace("#", ""));
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className="fixed top-0 left-0 w-full z-50
                 bg-[#020617]/80 backdrop-blur-xl
                 border-b border-white/10"
    >
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* LOGO */}
        <a href="#home" className="text-[22px] font-extrabold tracking-wide">
          <span className="text-white">M</span>
          <span className="text-red-500">Kulasekar</span>
        </a>

        {/* DESKTOP NAV */}
        <ul className="hidden md:flex items-center gap-10">
          {links.map((link) => {
            const isActive = active === link.href.replace("#", "");
            return (
              <li key={link.name} className="relative group">
                <a
                  href={link.href}
                  className={`text-[16px] font-medium transition-colors
                    ${
                      isActive
                        ? "text-red-500"
                        : "text-gray-300 hover:text-white"
                    }`}
                >
                  {link.name}
                </a>

                {/* GLASS NEON UNDERLINE */}
                <span
                  className={`absolute left-0 -bottom-2 h-[3px] rounded-full
                    bg-gradient-to-r from-red-500 via-pink-500 to-purple-500
                    transition-all duration-300
                    ${
                      isActive
                        ? "w-full opacity-100 shadow-[0_0_14px_rgba(239,68,68,0.9)]"
                        : "w-0 opacity-0 group-hover:w-full group-hover:opacity-100"
                    }`}
                />
              </li>
            );
          })}

          {/* RESUME BUTTON (DESKTOP) */}
          <li>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-4 px-5 py-2 rounded-full
                         border border-red-500 text-red-500
                         text-sm font-semibold
                         flex items-center gap-2
                         hover:bg-red-500 hover:text-white
                         shadow-[0_0_20px_rgba(239,68,68,0.4)]
                         transition"
            >
              <FaDownload className="text-sm" />
              Resume
            </a>
          </li>
        </ul>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-white text-xl"
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </nav>

      {/* MOBILE MENU */}
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="md:hidden bg-[#020617]/95 backdrop-blur-xl
                     border-t border-white/10"
        >
          <ul className="flex flex-col items-center gap-6 py-6">
            {links.map((link) => {
              const isActive = active === link.href.replace("#", "");
              return (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={`text-lg transition ${
                      isActive
                        ? "text-red-500"
                        : "text-gray-300 hover:text-red-500"
                    }`}
                  >
                    {link.name}
                  </a>
                </li>
              );
            })}

            {/* RESUME BUTTON (MOBILE) */}
            <li>
              <a
                href="/resume.pdf"
                target="_blank"
                onClick={() => setOpen(false)}
                className="mt-4 px-6 py-2 rounded-full
                           border border-red-500 text-red-500
                           text-lg font-semibold
                           flex items-center gap-2
                           hover:bg-red-500 hover:text-white
                           transition"
              >
                <FaDownload className="text-base" />
                Resume
              </a>
            </li>
          </ul>
        </motion.div>
      )}
    </header>
  );
}