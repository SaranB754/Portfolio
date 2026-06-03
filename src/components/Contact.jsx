import { CONTACT } from "../constants";
import { motion } from "framer-motion";
import { FaEnvelope, FaPhone, FaLinkedin, FaGithub } from "react-icons/fa";

const Contact = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const contactCardVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
    hover: {
      y: -8,
      transition: { duration: 0.3 },
    },
  };

  const iconContainerVariants = {
    hover: {
      scale: 1.1,
      transition: { duration: 0.3 },
    },
  };

  return (
    <div className="border-b border-neutral-900 pb-20 pt-10">
      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-6"
      >
        <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent mb-4">
          Get in Touch
        </h1>
        <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full"></div>
      </motion.div>

      {/* Subheading */}
      <motion.p
        variants={itemVariants}
        initial="hidden"
        whileInView="visible"
        className="text-center text-neutral-300 text-lg mb-6 max-w-3xl mx-auto leading-relaxed"
      >
        Full-Stack Developer crafting scalable web applications with attention to user experience and clean architecture—from frontend interfaces to robust backend systems.
      </motion.p>

      {/* CTA Status Badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="flex justify-center mb-12"
      >
        <div className="px-6 py-2 rounded-full bg-gradient-to-r from-purple-900/40 to-pink-900/40 border border-purple-500/50 backdrop-blur-sm">
          <span className="text-sm font-medium text-purple-300 flex items-center gap-2">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
            Available for opportunities
          </span>
        </div>
      </motion.div>

      {/* Contact Methods - Premium Card Design */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 max-w-2xl mx-auto px-4"
      >
        {/* Phone Card */}
        <motion.a
          href={`tel:${CONTACT.phoneNo}`}
          variants={contactCardVariants}
          whileHover="hover"
          className="group relative"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-2xl opacity-0 group-hover:opacity-100 blur-xl transition-all duration-300"></div>
          <div className="relative p-8 rounded-2xl border border-neutral-800 bg-neutral-950/50 backdrop-blur-sm hover:border-purple-500/50 transition-all duration-300 cursor-pointer overflow-hidden group">
            {/* Glow effect */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full -mr-16 -mt-16 group-hover:bg-purple-500/20 transition-all duration-300"></div>

            <div className="relative z-10 flex items-start gap-4">
              <motion.div
                variants={iconContainerVariants}
                whileHover="hover"
                className="p-4 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/30 group-hover:border-purple-500/60 transition-all duration-300"
              >
                <FaPhone className="text-2xl text-purple-400" />
              </motion.div>
              <div className="flex-1">
                <p className="text-xs uppercase tracking-widest text-neutral-500 font-semibold mb-2">
                  Phone
                </p>
                <p className="text-xl font-bold text-neutral-200 group-hover:text-purple-300 transition-colors duration-300">
                  {CONTACT.phoneNo}
                </p>
                <p className="text-xs text-neutral-500 mt-2">Click to call</p>
              </div>
            </div>
          </div>
        </motion.a>

        {/* Email Card */}
        <motion.a
          href={`mailto:${CONTACT.email}`}
          variants={contactCardVariants}
          whileHover="hover"
          className="group relative"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-2xl opacity-0 group-hover:opacity-100 blur-xl transition-all duration-300"></div>
          <div className="relative p-8 rounded-2xl border border-neutral-800 bg-neutral-950/50 backdrop-blur-sm hover:border-purple-500/50 transition-all duration-300 cursor-pointer overflow-hidden group">
            {/* Glow effect */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full -mr-16 -mt-16 group-hover:bg-purple-500/20 transition-all duration-300"></div>

            <div className="relative z-10 flex items-start gap-4">
              <motion.div
                variants={iconContainerVariants}
                whileHover="hover"
                className="p-4 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/30 group-hover:border-purple-500/60 transition-all duration-300"
              >
                <FaEnvelope className="text-2xl text-purple-400" />
              </motion.div>
              <div className="flex-1">
                <p className="text-xs uppercase tracking-widest text-neutral-500 font-semibold mb-2">
                  Email
                </p>
                <p className="text-lg font-bold text-neutral-200 group-hover:text-purple-300 transition-colors duration-300 break-all">
                  {CONTACT.email}
                </p>
                <p className="text-xs text-neutral-500 mt-2">Click to email</p>
              </div>
            </div>
          </div>
        </motion.a>
      </motion.div>

      {/* Divider */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent mb-12 max-w-md mx-auto"
      ></motion.div>

      {/* Social Links Section */}
      <motion.div
        variants={itemVariants}
        initial="hidden"
        whileInView="visible"
        className="text-center"
      >
        <p className="text-sm uppercase tracking-widest text-neutral-500 font-semibold mb-8">
          Connect & Explore
        </p>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          className="flex justify-center items-center gap-6"
        >
          {/* LinkedIn */}
          <motion.a
            href={CONTACT.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.15, y: -5 }}
            whileTap={{ scale: 0.95 }}
            className="group relative"
            title="Connect on LinkedIn"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/40 to-cyan-500/40 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-all duration-300 -z-10"></div>
            <div className="p-4 rounded-full border-2 border-purple-500/60 bg-neutral-950/80 backdrop-blur-sm group-hover:border-purple-400 group-hover:bg-purple-500/20 transition-all duration-300 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/0 via-purple-500/20 to-purple-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <FaLinkedin className="text-2xl text-purple-400 group-hover:text-purple-300 relative z-10 transition-colors duration-300" />
            </div>
          </motion.a>

          {/* GitHub */}
          <motion.a
            href={CONTACT.github}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.15, y: -5 }}
            whileTap={{ scale: 0.95 }}
            className="group relative"
            title="Check out my GitHub"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-gray-500/40 to-purple-500/40 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-all duration-300 -z-10"></div>
            <div className="p-4 rounded-full border-2 border-purple-500/60 bg-neutral-950/80 backdrop-blur-sm group-hover:border-purple-400 group-hover:bg-purple-500/20 transition-all duration-300 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/0 via-purple-500/20 to-purple-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <FaGithub className="text-2xl text-purple-400 group-hover:text-purple-300 relative z-10 transition-colors duration-300" />
            </div>
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Bottom CTA */}
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.6 }}
        className="text-center text-neutral-500 text-sm mt-12 italic"
      >
        Let's build something amazing together
      </motion.p>
    </div>
  );
};

export default Contact;