import React from "react";
import { Outlet } from "react-router-dom";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "./ThemeContext";
import SideBar from "./SideBar";

const Layout = () => {
  const { dark, setDark } = useTheme();

  return (
    <div className="flex min-h-screen text-black bg-white dark:bg-gray-900 dark:text-white">
      {/* Sidebar */}
      <SideBar />

      {/* Main Content */}
      <div className="flex flex-col flex-1">
        {/* Header */}
        <header className="flex items-center justify-between p-4 bg-gray-100 shadow-md dark:bg-gray-800">
          <h1 className="text-xl font-bold">My Website</h1>
          <button
            onClick={() => setDark(!dark)}
            className="p-2 transition bg-gray-200 rounded-full dark:bg-gray-700 hover:scale-105"
          >
            {dark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </header>

        {/* Render Pages */}
        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
