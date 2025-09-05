import React from "react";
import { motion } from "framer-motion";

// Variants for staggering animations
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

const WhatIsCrm = () => {
  return (
    <div className="max-w-6xl p-6 mx-auto sm:p-10">
      {/* Title */}
      <motion.h1
        initial={{ opacity: 0, y: -20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="mb-6 text-3xl font-extrabold text-center text-gray-800 dark:text-gray-100 sm:text-4xl"
      >
        What is CRM?
      </motion.h1>

      {/* Introduction */}
      <motion.p
        variants={itemVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="mb-8 text-lg leading-relaxed text-gray-600 dark:text-gray-300 sm:text-xl"
      >
        <span className="font-semibold text-gray-800 dark:text-gray-100">
          Customer Relationship Management (CRM)
        </span>{" "}
        is both a strategy and a software solution that helps businesses manage
        interactions with customers and prospects. A CRM system centralizes
        data—such as contact details, communication history, and purchase
        records—making it easier to build strong relationships, improve customer
        satisfaction, and increase sales.
      </motion.p>

      {/* Key Features */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="mb-10"
      >
        <motion.h2
          variants={itemVariants}
          className="mb-4 text-2xl font-semibold text-gray-700 dark:text-gray-200 sm:text-3xl"
        >
          Key Features of CRM
        </motion.h2>
        <motion.ul
          variants={containerVariants}
          className="space-y-3 text-gray-600 list-disc list-inside dark:text-gray-300"
        >
          {[
            "Contact Management: Store and organize customer details in one place.",
            "Sales Tracking: Monitor leads, deals, and pipelines efficiently.",
            "Customer Support: Provide faster and more personalized service.",
            "Analytics: Gain insights to make better business decisions.",
            "Automation: Save time with automated tasks like emails and follow-ups.",
          ].map((text, i) => (
            <motion.li key={i} variants={itemVariants}>
              {text}
            </motion.li>
          ))}
        </motion.ul>
      </motion.div>

      {/* Types of CRM */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="mb-10"
      >
        <motion.h2
          variants={itemVariants}
          className="mb-4 text-2xl font-semibold text-gray-700 dark:text-gray-200 sm:text-3xl"
        >
          Types of CRM Systems
        </motion.h2>
        <motion.div
          variants={containerVariants}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {[
            {
              title: "Operational CRM",
              desc: "Focuses on automating sales, marketing, and service processes to improve efficiency.",
            },
            {
              title: "Analytical CRM",
              desc: "Analyzes customer data to improve decision-making, targeting, and strategy.",
            },
            {
              title: "Collaborative CRM",
              desc: "Enables better communication across departments for seamless customer interactions.",
            },
          ].map((crm, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              className="p-6 transition bg-white shadow-md dark:bg-gray-800 rounded-2xl"
            >
              <h3 className="mb-2 text-lg font-bold text-indigo-600 dark:text-indigo-400">
                {crm.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300">{crm.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Why Businesses Use CRM */}
      <motion.div
        variants={itemVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="mb-10"
      >
        <h2 className="mb-4 text-2xl font-semibold text-gray-700 dark:text-gray-200 sm:text-3xl">
          Why Businesses Use CRM
        </h2>
        <p className="mb-4 text-gray-600 dark:text-gray-300 sm:text-lg">
          Imagine running a business where every customer interaction is tracked
          and accessible instantly. CRM empowers businesses to{" "}
          <span className="font-semibold dark:text-gray-100">
            boost sales, improve loyalty, and operate more efficiently
          </span>
          . From small startups to large enterprises, CRM transforms the way
          companies connect with their customers.
        </p>
      </motion.div>

      {/* Benefits */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="mt-10"
      >
        <motion.h2
          variants={itemVariants}
          className="mb-4 text-2xl font-semibold text-gray-700 dark:text-gray-200 sm:text-3xl"
        >
          Benefits of CRM
        </motion.h2>
        <motion.ul
          variants={containerVariants}
          className="space-y-3 text-gray-600 list-disc list-inside dark:text-gray-300"
        >
          {[
            "Improved customer relationships and retention.",
            "Streamlined communication across departments.",
            "Increased productivity through automation.",
            "Data-driven insights for smarter strategies.",
            "Higher sales conversion rates and revenue growth.",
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
        className="mt-10"
      >
        <motion.h2
          variants={itemVariants}
          className="mb-4 text-2xl font-semibold text-gray-700 dark:text-gray-200 sm:text-3xl"
        >
          Best Practices for Using CRM
        </motion.h2>
        <motion.ul
          variants={containerVariants}
          className="space-y-3 text-gray-600 list-disc list-inside dark:text-gray-300"
        >
          {[
            "Keep customer data clean, updated, and accurate.",
            "Train employees to maximize CRM efficiency.",
            "Leverage automation but keep personalization intact.",
            "Regularly review reports and analytics for improvements.",
            "Integrate CRM with other business tools for full efficiency.",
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

export default WhatIsCrm;
