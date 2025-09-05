import React from "react";
import { motion } from "framer-motion";

const EmailTemplates = () => {
    return (
        <div className="px-4 py-10 transition-colors duration-300 bg-white dark:bg-gray-900 sm:px-6 md:px-12 lg:px-20">
            <motion.h1
                initial={{ opacity: 0, y: -40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                viewport={{ once: true }}
                className="mb-16 text-3xl font-bold text-center text-gray-900 dark:text-white sm:text-4xl md:text-5xl"
            >
                CRM Email Templates for Business
            </motion.h1>

            {/* Section 1 */}
            <div className="grid items-center grid-cols-1 gap-8 p-6 md:grid-cols-1 xl:grid-cols-2">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="order-1 text-center md:text-left"
                >
                    <h2 className="mb-4 text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl md:text-4xl">
                        What are CRM email templates?
                    </h2>
                    <p className="leading-relaxed text-gray-600 dark:text-gray-300 sm:text-base md:text-lg lg:text-xl">
                        CRM email templates are reusable communication formats that allow businesses to save time and maintain consistency across customer interactions. They ensure every email aligns with brand standards while making it easy to personalize messages for different stages of the customer journey. By reducing manual effort and minimizing errors, these templates improve efficiency and help teams focus on building stronger customer relationships.
                    </p>
                </motion.div>
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="flex justify-center order-2"
                >
                    <img
                        src="/images/EmialTemplatesImages/eamiltemplateimge.jpg"
                        alt="CRM Email Template"
                        className="object-contain w-full max-w-sm transition-transform duration-500 shadow-lg sm:max-w-md md:max-w-lg lg:max-w-xl xl:max-w-2xl rounded-xl hover:scale-105"
                    />
                </motion.div>
            </div>

           
            <div className="grid items-center grid-cols-1 gap-8 p-6 md:grid-cols-1 xl:grid-cols-2">
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="order-1 text-center md:text-left xl:order-2"
                >
                    <h2 className="mb-4 text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl md:text-4xl">
                        Email templates in Salesforce CRM
                    </h2>
                    <p className="leading-relaxed text-gray-600 dark:text-gray-300 sm:text-base md:text-lg lg:text-xl">
                        Salesforce CRM provides powerful email template capabilities that enable teams to automate communication and personalize outreach at scale. Templates can include dynamic fields such as customer names, activities, or company details, making every message more relevant. From nurturing leads to supporting customers, Salesforce templates help businesses deliver the right message at the right time with consistency and accuracy.
                    </p>
                </motion.div>
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="flex justify-center order-2 xl:order-1"
                >
                    <img
                        src="/images/EmialTemplatesImages/fairforseemialtmplateimge.jpg"
                        alt="Salesforce Email Template"
                        className="object-contain w-full max-w-sm transition-transform duration-500 shadow-lg sm:max-w-md md:max-w-lg lg:max-w-xl xl:max-w-2xl rounded-xl hover:scale-105"
                    />
                </motion.div>
            </div>

        
            <div className="grid items-center grid-cols-1 gap-8 p-6 md:grid-cols-1 xl:grid-cols-2">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="order-1 text-center md:text-left"
                >
                    <h2 className="mb-4 text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl md:text-4xl">
                        Custom template generator for CRM
                    </h2>
                    <p className="leading-relaxed text-gray-600 dark:text-gray-300 sm:text-base md:text-lg lg:text-xl">
                        A custom template generator empowers organizations to design branded, professional email templates tailored to their unique workflows. Teams can create layouts, adjust styles, and add dynamic CRM fields to deliver personalized communication at scale. This flexibility not only strengthens brand identity but also improves customer engagement by ensuring messages are both visually appealing and contextually relevant.
                    </p>
                </motion.div>
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="flex justify-center order-2"
                >
                    <img
                        src="/images/EmialTemplatesImages/customemialgenerator.jpg"
                        alt="Custom Email Generator"
                        className="object-contain w-full max-w-sm transition-transform duration-500 shadow-lg sm:max-w-md md:max-w-lg lg:max-w-xl xl:max-w-2xl rounded-xl hover:scale-105"
                    />
                </motion.div>
            </div>
        </div>
    );
};

export default EmailTemplates;
