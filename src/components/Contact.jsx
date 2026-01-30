import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative py-32 px-6 bg-gradient-to-br from-[#06283D] via-[#021B2A] to-[#020617]"
    >
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <h2 className="text-5xl md:text-6xl font-extrabold mb-4">
            Contact <span className="text-red-500">Me!</span>
          </h2>
          <p className="text-gray-400">
            Let’s build something great together
          </p>
        </motion.div>

        {/* Contact Form */}
        <motion.form
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8
                     p-10 rounded-3xl
                     bg-white/5 backdrop-blur-xl
                     border border-white/10
                     shadow-[0_0_60px_rgba(239,68,68,0.25)]"
        >
          {/* Full Name */}
          <input
            type="text"
            placeholder="Full Name"
            className="col-span-1 px-6 py-4 rounded-xl
                       bg-white/10 text-white
                       border border-white/10
                       focus:outline-none focus:border-red-500"
          />

          {/* Email */}
          <input
            type="email"
            placeholder="Email Address"
            className="col-span-1 px-6 py-4 rounded-xl
                       bg-white/10 text-white
                       border border-white/10
                       focus:outline-none focus:border-red-500"
          />

          {/* Mobile */}
          <input
            type="text"
            placeholder="Mobile Number"
            className="col-span-1 px-6 py-4 rounded-xl
                       bg-white/10 text-white
                       border border-white/10
                       focus:outline-none focus:border-red-500"
          />

          {/* Subject */}
          <input
            type="text"
            placeholder="Email Subject"
            className="col-span-1 px-6 py-4 rounded-xl
                       bg-white/10 text-white
                       border border-white/10
                       focus:outline-none focus:border-red-500"
          />

          {/* Message */}
          <textarea
            rows="6"
            placeholder="Your Message"
            className="col-span-1 md:col-span-2 px-6 py-4 rounded-xl
                       bg-white/10 text-white
                       border border-white/10
                       focus:outline-none focus:border-red-500 resize-none"
          ></textarea>

          {/* Button */}
          <div className="col-span-1 md:col-span-2 text-center">
            <button
              type="submit"
              className="px-12 py-4 rounded-full
                         bg-gradient-to-r from-red-500 to-pink-500
                         text-white font-semibold
                         shadow-xl hover:scale-105
                         hover:shadow-red-500/40
                         transition"
            >
              Send Message
            </button>
          </div>
        </motion.form>

      </div>
    </section>
  );
}