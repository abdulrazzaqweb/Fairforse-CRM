import React from "react";
import { Link } from "react-router-dom";

const SideBar = () => {
  const links = [
    { path: "/", label: "What is CRM?" },
    { path: "/fairforce", label: "What is Fairforse?" },
    { path: "/appsfairforce", label: "Apps in Fairforse" },
    { path: "/modules", label: "What are Modules?" },
    {path:"/fairforse-sales",label:"Fairforse For Sales"},
    {path:"/email-templates", label:" Email Templates Fairforse"}
  ];

  return (
    <aside className="w-64 min-h-screen p-6 bg-white shadow-md dark:bg-gray-900">
      <h2 className="mb-8 text-2xl font-bold text-gray-800 dark:text-gray-100">
        Help Center
      </h2>
      <nav>
        <ul className="space-y-3">
          {links.map((link,index) => (
            <li key={index}>
              <Link
                to={link.path}
                className="inline-block px-3 py-2 text-gray-600 transition rounded-lg dark:text-gray-300 hover:bg-gray-900 hover:text-gray-300"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default SideBar;
