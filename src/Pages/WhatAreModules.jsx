import React from "react";
import { motion } from "framer-motion";

const WhatAreModules = () => {
  // Parent container animation (for stagger effect)
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 },
    },
  };

  // Child fade-up animation
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <motion.div
      className="px-4 py-12 mx-auto max-w-7xl sm:px-6 lg:px-8"
      variants={container}
      initial="hidden"
      animate="visible"
    >
      {/* Page Title */}
      <motion.h1
        variants={fadeUp}
        className="mb-6 text-3xl font-extrabold text-left text-gray-800 sm:text-4xl dark:text-gray-100"
      >
        What Are CRM Modules?
      </motion.h1>

      {/* Introduction */}
      <motion.p
        variants={fadeUp}
        className="max-w-3xl mb-10 text-lg leading-relaxed text-left text-gray-600 sm:text-xl dark:text-gray-300"
      >
        In a{" "}
        <span className="font-semibold text-indigo-600 dark:text-indigo-400">
          Customer Relationship Management (CRM)
        </span>{" "}
        system, a <strong>module</strong> represents a dedicated functional area
        designed to manage a specific business process. Each module is
        self-contained, yet seamlessly integrated with other modules, providing
        businesses with a unified platform to manage sales, marketing, service,
        and operations efficiently.
      </motion.p>

      {/* Benefits Section */}
      <motion.div variants={fadeUp} className="mb-12">
        <h2 className="mb-6 text-2xl font-semibold text-gray-700 sm:text-3xl dark:text-gray-100">
          Why CRM Modules Are Important
        </h2>
        <motion.ul
          variants={container}
          className="space-y-3 text-gray-600 list-disc list-inside dark:text-gray-300"
        >
          {[
            "Process Optimization: Streamline core business workflows like sales, support, and marketing.",
            "Collaboration: Align sales, marketing, and service teams on a single platform.",
            "Scalability: Add or customize modules as the business grows.",
            "Data Centralization: Maintain a single source of truth across departments.",
            "Customer Experience: Deliver consistent and personalized interactions across all touchpoints.",
          ].map((text, i) => (
            <motion.li key={i} variants={fadeUp}>
              {text}
            </motion.li>
          ))}
        </motion.ul>
      </motion.div>

      {/* Types of CRM Modules */}
      <motion.div variants={fadeUp} className="mb-12">
        <h2 className="mb-6 text-2xl font-semibold text-gray-700 sm:text-3xl dark:text-gray-100">
          Common CRM Modules
        </h2>
        <motion.div
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          variants={container}
        >
          {[
            {
              title: "Sales Module",
              desc: "Manages leads, opportunities, pipelines, and forecasting to boost revenue.",
            },
            {
              title: "Marketing Module",
              desc: "Handles campaigns, email marketing, customer segmentation, and automation.",
            },
            {
              title: "Customer Support Module",
              desc: "Tracks tickets, SLAs, and knowledge base to resolve customer issues quickly.",
            },
            {
              title: "Analytics & Reporting",
              desc: "Provides dashboards and reports for data-driven decision-making.",
            },
            {
              title: "Inventory & Orders",
              desc: "Monitors product availability, purchase orders, and invoicing.",
            },
            {
              title: "Integration Module",
              desc: "Connects with external apps (ERP, email, telephony, social platforms).",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              whileHover={{ scale: 1.05, transition: { duration: 0.3 } }}
              className="p-6 transition-all bg-white border shadow-md rounded-2xl dark:bg-gray-800 hover:shadow-xl"
            >
              <h3 className="mb-2 text-lg font-bold text-indigo-600 dark:text-indigo-400">
                {item.title}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Real-Life Example */}
      <motion.div variants={fadeUp}>
        <h2 className="mb-4 text-2xl font-semibold text-gray-700 sm:text-3xl dark:text-gray-100">
          Real-Life Example
        </h2>
        <p className="mb-6 text-gray-600 sm:text-lg dark:text-gray-300">
          Imagine a{" "}
          <span className="font-semibold">sales representative</span> using the
          Sales module to track leads, while the{" "}
          <span className="font-semibold">marketing team</span> runs campaigns in
          the Marketing module. At the same time,{" "}
          <span className="font-semibold">support agents</span> manage tickets in
          the Service module. Each module works independently but shares data in
          real time, ensuring the entire organization operates in sync.
        </p>
      </motion.div>

      {/* Best Practices */}
      <motion.div variants={fadeUp} className="mt-12">
        <h2 className="mb-4 text-2xl font-semibold text-gray-700 sm:text-3xl dark:text-gray-100">
          Best Practices for CRM Modules
        </h2>
        <motion.ul
          variants={container}
          className="space-y-3 text-gray-600 list-disc list-inside dark:text-gray-300"
        >
          {[
            "Define clear objectives for each module before implementation.",
            "Customize modules to align with your business processes.",
            "Avoid unnecessary complexity by keeping workflows simple.",
            "Ensure seamless integration between modules and external tools.",
            "Regularly review and update modules to adapt to business growth.",
          ].map((text, i) => (
            <motion.li key={i} variants={fadeUp}>
              {text}
            </motion.li>
          ))}
        </motion.ul>
      </motion.div>
    </motion.div>
  );
};

export default WhatAreModules;
