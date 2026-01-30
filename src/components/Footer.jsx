import { FaGithub, FaLinkedin, FaArrowUp } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="relative bg-[#020617] py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">

        {/* Left */}
        <p className="text-gray-400 text-sm text-center md:text-left">
          © {new Date().getFullYear()}{" "}
          <span className="text-white font-semibold">
            M Kulasekar Reddy
          </span>{" "}
          | All Rights Reserved
        </p>

        {/* Social Icons */}
        <div className="flex gap-6">
          <a
            href="https://github.com/yourusername"
            target="_blank"
            className="text-gray-400 hover:text-red-500 transition text-xl"
          >
            <FaGithub />
          </a>

          <a
            href="https://linkedin.com/in/yourusername"
            target="_blank"
            className="text-gray-400 hover:text-red-500 transition text-xl"
          >
            <FaLinkedin />
          </a>
        </div>

        {/* Scroll to Top */}
        <a
          href="#home"
          className="w-12 h-12 flex items-center justify-center
                     rounded-full bg-white/10
                     hover:bg-red-500 hover:text-white
                     transition shadow-lg"
        >
          <FaArrowUp />
        </a>
      </div>
    </footer>
  );
}