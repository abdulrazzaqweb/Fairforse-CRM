import React from "react";
import { motion } from "framer-motion";

const AppsInFairforce = () => {
  const apps = [
    {
      title: "Integrations",
      description:
        "Connect Fairforce CRM with your favorite tools and platforms. Seamless integrations ensure all customer data flows across marketing, sales, and support—eliminating silos and improving decision-making.",
      img: "/images/Integrations.jpg",
    },
    {
      title: " Email Automations",
      description:
        "Eliminate repetitive tasks with intelligent workflow automation. From lead nurturing to follow-ups, automation ensures every customer touchpoint is timely and consistent.",
      img: "/images/eamil-automations.jpg",
    },
    {
      title: "Calendar",
      description:
        "Keep your sales and service teams aligned with a shared calendar. Schedule meetings, set reminders, and sync activities across the CRM to never miss an opportunity.",
      img: "/images/calander-images.jpg",
    },
    {
      title: "Booking System",
      description:
        "Allow customers to book appointments directly into your CRM. Automate confirmations, reminders, and updates to provide a smooth, customer-first scheduling experience.",
      img: "/images/booikngincrm.jpg",
    },
    {
      title: "Meetings",
      description:
        "Plan, manage, and track meetings directly in Fairforce CRM. Integrate with video conferencing tools and ensure all notes, attendees, and outcomes are logged in one place.",
      img: "/images/meetings.jpg",
    },
    {
      title: "Task Management",
      description:
        "Assign, track, and complete tasks with ease. CRM-based task management keeps sales and support teams productive, accountable, and focused on customer success.",
      img: "/images/Taskmanagments.jpg",
    },
    {
      title: "Approval System",
      description:
        "Automate approvals for discounts, proposals, or custom requests. The built-in approval workflow ensures compliance, faster decision-making, and smoother deal closures.",
      img: "/public/images/Approvel-system.jpg",
    },
  ];

  // Parent container animation
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.25, delayChildren: 0.2 },
    },
  };

  // Card animation
  const cardVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: "spring", stiffness: 80, damping: 12 },
    },
  };

  return (
    <div className="px-4 py-12 mx-auto max-w-7xl sm:px-6 lg:px-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-10 text-center"
      >
        <h1 className="text-3xl font-extrabold text-gray-800 sm:text-4xl dark:text-gray-100">
          Explore Apps in Fairforce
        </h1>
        <p className="max-w-2xl mx-auto mt-3 text-gray-600 dark:text-gray-300">
          Fairforce CRM offers a suite of integrated applications designed to
          streamline workflows, strengthen customer relationships, and accelerate
          growth. Each app is built to maximize efficiency and customer impact.
        </p>
      </motion.div>

      {/* Cards Grid */}
      <motion.div
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {apps.map((app, index) => (
          <motion.div
            key={index}
            variants={cardVariants}
            whileHover={{ scale: 1.05, rotate: 1 }}
            whileTap={{ scale: 0.98 }}
            className="overflow-hidden transition-all duration-300 bg-white border shadow-md rounded-2xl hover:shadow-xl dark:bg-gray-800"
          >
            <motion.img
              src={app.img}
              alt={app.title}
              className="object-cover w-full h-40 sm:h-48"
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.4 }}
            />
            <div className="p-5">
              <h2 className="mb-2 text-lg font-semibold text-gray-800 dark:text-gray-100">
                {app.title}
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                {app.description}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default AppsInFairforce;
