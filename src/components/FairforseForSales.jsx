import React, { useState } from "react";
import { CheckCircle } from "lucide-react";
import { motion } from "framer-motion"; // ✅ Import motion

const FairforseForSales = () => {
  const [activeTab, setActiveTab] = useState("workflow");

  const tabs = [
    {
      id: "workflow",
      name: "Workflow",
      heading: "Streamlined Sales Workflows",
      description:
        "Fairforse CRM transforms your sales operations by creating structured, automated workflows that eliminate repetitive manual tasks. Sales representatives no longer have to worry about missing follow-ups or managing multiple spreadsheets — everything is handled seamlessly inside the system. Workflows can be fully customized to match your sales pipeline, ensuring that every stage is consistent and aligned with company standards. Automated notifications, reminders, and handoffs reduce bottlenecks and enhance accountability. By optimizing workflows, sales teams gain more time to focus on building client relationships and driving revenue instead of wasting energy on administrative tasks.",
      list: [
        "Automated follow-ups, reminders, and task assignments",
        "Customizable sales pipelines tailored to your business model",
        "Seamless lead-to-deal transitions across departments",
        "Approval flows to ensure compliance and consistency",
      ],
      image: "/images/workflow.jpg",
    },
    {
      id: "lead",
      name: "Lead Management",
      heading: "Effective Lead Management",
      description:
        "Fairforse CRM provides a complete 360° view of every lead, empowering your sales teams to engage with prospects more intelligently. From capturing leads through forms, emails, or third-party integrations to nurturing them with personalized communication, everything is centralized. Lead scoring ensures that high-value opportunities are prioritized and attended to without delay. With detailed activity timelines, sales teams can understand the history of interactions and plan the next best step. Built-in analytics provide insights into conversion likelihood, helping sales reps focus their time on leads that matter most. The result is stronger relationships, shorter sales cycles, and increased deal closure rates.",
      list: [
        "360° view of every lead, including interaction history",
        "Lead scoring and intelligent prioritization based on engagement",
        "Multi-channel communication logging (email, calls, meetings)",
        "AI-driven insights for higher conversion opportunities",
      ],
      image: "/images/crmmanagment.JPG",
    },
    {
      id: "custom",
      name: "Custom",
      heading: "Customizable Sales Experience",
      description:
        "Every organization operates differently, which is why Fairforse CRM is designed to be fully adaptable. From custom fields and modules to personalized workflows, you can shape the CRM to reflect the way your business works. Whether you need industry-specific pipelines, unique data capture forms, or specialized reporting structures, Fairforse can be configured to match. Role-based permissions ensure that team members only access relevant information, maintaining both security and efficiency. This flexibility allows businesses to scale confidently, knowing the CRM can grow and evolve with their needs. With endless customization, you are never locked into rigid processes that slow down growth.",
      list: [
        "Custom fields, modules, and workflows",
        "Adaptable pipelines for different products or regions",
        "Role-based access controls to ensure data security",
        "Tailored dashboards for managers, executives, and agents",
      ],
      image: "/images/custom.jpg",
    },
    {
      id: "sales",
      name: "Sales",
      heading: "Boost Sales Performance",
      description:
        "Fairforse CRM equips sales teams with cutting-edge tools to consistently hit targets and close deals faster. With real-time collaboration features, reps can coordinate seamlessly with marketing, support, and management. Detailed deal tracking provides transparency into pipeline health, while forecasting tools give leaders confidence in revenue projections. AI-powered recommendations highlight the most promising opportunities, ensuring no deal falls through the cracks. Performance analytics allow managers to coach teams effectively and identify bottlenecks in the sales process. Together, these features create a sales engine that not only boosts productivity but also enhances customer satisfaction and long-term loyalty.",
      list: [
        "Deal tracking with detailed forecasting capabilities",
        "Real-time collaboration between sales, marketing, and support",
        "Team performance analytics with actionable KPIs",
        "AI-powered recommendations to identify the best opportunities",
      ],
      image: "/images/slaes.jpg",
    },
    {
      id: "dashboard",
      name: "Dashboard",
      heading: "Insightful Dashboards & Reports",
      description:
        "Data-driven decision-making is at the heart of Fairforse CRM’s dashboard system. Every stakeholder — from sales reps to executives — can access visual, real-time insights that reflect their priorities. Dashboards can be customized to highlight KPIs such as conversion rates, pipeline velocity, and revenue forecasts. Advanced filters and drill-down capabilities make it easy to uncover trends and take corrective actions instantly. Reports are exportable, making it simple to share updates with teams or leadership. By turning complex sales data into intuitive visualizations, Fairforse empowers businesses to respond proactively to challenges and stay ahead of the competition.",
      list: [
        "Visual KPIs and performance metrics",
        "Customizable reports for different departments",
        "Real-time updates with predictive forecasting",
        "Exportable insights for stakeholders and decision-makers",
      ],
      image: "/images/dashborad.jpg",
    },
  ];

  const activeContent = tabs.find((tab) => tab.id === activeTab);

  // 🔥 Animation Variants
  const fadeLeft = {
    hidden: { x: -40, opacity: 0 },
    visible: { x: 0, opacity: 1, transition: { duration: 0.8, ease: "easeInOut" } },
  };

  const fadeRight = {
    hidden: { x: 40, opacity: 0 },
    visible: { x: 0, opacity: 1, transition: { duration: 0.8, ease: "easeInOut" } },
  };

  const fadeUpStagger = {
    hidden: { opacity: 0, y: 20 },
    visible: (i = 1) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.15, duration: 0.6, ease: "easeOut" },
    }),
  };

  return (
    <div className="px-6 py-12 mx-auto max-w-7xl">
      {/* Page Header */}
      <h1 className="mb-4 text-3xl font-extrabold text-center text-gray-800 sm:text-4xl dark:text-gray-100">
        Fairforse CRM for Sales
      </h1>
      <p className="max-w-4xl mx-auto mb-10 text-lg leading-relaxed text-left text-gray-600 dark:text-gray-300">
        Fairforse CRM is built to empower modern sales organizations by
        combining automation, intelligence, and flexibility in one unified
        platform. From capturing leads to closing deals, Fairforse ensures that
        your team has the right tools to sell smarter, faster, and more
        effectively. With customizable workflows, advanced lead management, and
        real-time dashboards, Fairforse adapts to your unique business model and
        scales as you grow.
      </p>

      {/* Tabs */}
      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-5 py-2 rounded-full text-sm font-medium transition ${
              activeTab === tab.id
                ? "bg-indigo-600 text-white shadow-md"
                : "bg-gray-200 text-gray-700 dark:bg-gray-700 dark:text-gray-300 hover:bg-indigo-100 dark:hover:bg-gray-600"
            }`}
          >
            {tab.name}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="grid items-stretch grid-cols-1 gap-10 lg:grid-cols-2">
        {/* Left Content */}
        <motion.div
          key={activeContent.id + "-left"}
          variants={fadeLeft}
          initial="hidden"
          animate="visible"
          className="flex flex-col justify-between"
        >
          <h2 className="mb-4 text-2xl font-bold text-gray-800 dark:text-gray-100">
            {activeContent.heading}
          </h2>

          {/* Description */}
          <motion.p
            key={activeContent.id + "-desc"}
            variants={fadeLeft}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.2 }}
            className="mb-6 text-gray-600 dark:text-gray-300"
          >
            {activeContent.description}
          </motion.p>

          {/* List - stagger animation */}
          <ul className="space-y-3">
            {activeContent.list.map((item, i) => (
              <motion.li
                key={i}
                custom={i}
                variants={fadeUpStagger}
                initial="hidden"
                animate="visible"
                className="flex items-start gap-2 text-gray-700 dark:text-gray-300"
              >
                <CheckCircle className="w-5 h-5 text-indigo-600 shrink-0" />
                <span>{item}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Right Image */}
        <motion.div
          key={activeContent.id + "-image"}
          variants={fadeRight}
          initial="hidden"
          animate="visible"
          className="flex"
        >
          <img
            src={activeContent.image}
            alt={activeContent.heading}
            className="object-cover w-full h-full shadow-lg rounded-2xl"
          />
        </motion.div>
      </div>
    </div>
  );
};

export default FairforseForSales;
