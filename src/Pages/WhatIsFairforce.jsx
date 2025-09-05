import React from "react";
import { SquareAsterisk, CheckCircle2, Users, Zap } from "lucide-react";
import { motion } from "framer-motion";

// Variants for stagger animations
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const WhatIsFairforce = () => {
  return (
    <div className="max-w-6xl p-6 mx-auto sm:p-10">
      {/* Title */}
      <motion.h1
        initial={{ opacity: 0, y: -20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="mb-8 text-3xl font-extrabold text-center text-gray-800 dark:text-gray-100 sm:text-4xl"
      >
        What is Fairforse?
      </motion.h1>

      {/* Intro */}
      <motion.p
        variants={itemVariants}
        initial="hidden"
        animate="visible"
        className="mb-16 text-lg leading-relaxed text-center text-gray-600 dark:text-gray-300 sm:text-xl sm:text-left"
      >
        <span className="font-semibold text-gray-800 dark:text-gray-100">
          Fairforse
        </span>{" "}
        is an innovative digital platform that unifies powerful tools,
        applications, and resources in one place. It empowers businesses, teams,
        and individuals to work smarter, collaborate better, and achieve more—
        while maintaining transparency and fairness at every step.
      </motion.p>

      {/* Core Values */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="mb-16"
      >
        <motion.h2
          variants={itemVariants}
          className="mb-6 text-2xl font-semibold text-gray-700 dark:text-gray-200 sm:text-3xl"
        >
          Core Values of Fairforse
        </motion.h2>
        <motion.ul
          variants={containerVariants}
          className="space-y-3 text-gray-600 list-disc list-inside dark:text-gray-300"
        >
          {[
            "Transparency: Building trust through open and clear communication.",
            "Collaboration: Helping teams and individuals work together seamlessly.",
            "Innovation: Delivering modern solutions that solve real-world challenges.",
            "Empowerment: Giving users the tools they need to succeed independently.",
          ].map((text, i) => (
            <motion.li key={i} variants={itemVariants}>
              {text}
            </motion.li>
          ))}
        </motion.ul>
      </motion.div>

      {/* Why It Matters */}
      <motion.div
        variants={itemVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="mb-16"
      >
        <h2 className="flex items-center gap-2 mb-6 text-2xl font-semibold text-gray-700 dark:text-gray-200 sm:text-3xl">
          <SquareAsterisk
            size={32}
            className="text-gray-600 dark:text-gray-400"
          />
          Why Fairforse Matters
        </h2>
        <p className="text-gray-600 dark:text-gray-300 sm:text-lg">
          In today's fast-paced world, businesses and individuals need more than
          just tools—they need a trusted ecosystem that supports growth and
          fairness. Fairforce makes it possible to{" "}
          <span className="font-semibold dark:text-gray-100">
            simplify workflows, strengthen collaboration, and unlock new
            opportunities
          </span>{" "}
          while staying true to ethical values.
        </p>
      </motion.div>

      {/* Key Features */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="mb-16"
      >
        <motion.h2
          variants={itemVariants}
          className="mb-6 text-2xl font-semibold text-gray-700 dark:text-gray-200 sm:text-3xl"
        >
          Key Features of Fairforse
        </motion.h2>
        <motion.div
          variants={containerVariants}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {[
            {
              icon: <Users className="mb-3 text-indigo-600" size={32} />,
              title: "Collaboration Hub",
              desc: "Bring teams together with integrated tools for communication and project management.",
            },
            {
              icon: <CheckCircle2 className="mb-3 text-indigo-600" size={32} />,
              title: "Trusted Transparency",
              desc: "Ensure fairness and accountability across all workflows and interactions.",
            },
            {
              icon: <Zap className="mb-3 text-indigo-600" size={32} />,
              title: "Smart Innovation",
              desc: "Leverage modern digital tools designed to adapt to evolving business challenges.",
            },
          ].map((feature, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              className="p-6 transition bg-white shadow-md dark:bg-gray-800 rounded-2xl"
            >
              {feature.icon}
              <h3 className="mb-2 text-lg font-bold text-indigo-600 dark:text-indigo-400">
                {feature.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Benefits */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="mb-16"
      >
        <motion.h2
          variants={itemVariants}
          className="mb-6 text-2xl font-semibold text-gray-700 dark:text-gray-200 sm:text-3xl"
        >
          Benefits of Using Fairforse
        </motion.h2>
        <motion.ul
          variants={containerVariants}
          className="space-y-3 text-gray-600 list-disc list-inside dark:text-gray-300"
        >
          {[
            "Unified platform with all essential tools in one place.",
            "Enhanced collaboration for both teams and individuals.",
            "Improved trust and accountability through transparency.",
            "Increased productivity by reducing complexity.",
            "Adaptable to businesses of all sizes and industries.",
          ].map((text, i) => (
            <motion.li key={i} variants={itemVariants}>
              {text}
            </motion.li>
          ))}
        </motion.ul>
      </motion.div>

      {/* Best Practices */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="mb-8"
      >
        <motion.h2
          variants={itemVariants}
          className="mb-6 text-2xl font-semibold text-gray-700 dark:text-gray-200 sm:text-3xl"
        >
          Best Practices with Fairforse
        </motion.h2>
        <motion.ul
          variants={containerVariants}
          className="space-y-3 text-gray-600 list-disc list-inside dark:text-gray-300"
        >
          {[
            "Leverage collaboration tools to break down silos between teams.",
            "Maintain transparency by documenting workflows clearly.",
            "Continuously adopt innovative features as your needs evolve.",
            "Empower individuals by giving them ownership of their tasks.",
            "Integrate Fairforce with your existing business ecosystem.",
          ].map((text, i) => (
            <motion.li key={i} variants={itemVariants}>
              {text}
            </motion.li>
          ))}
        </motion.ul>
      </motion.div>
    </div>
  );
};

export default WhatIsFairforce;
