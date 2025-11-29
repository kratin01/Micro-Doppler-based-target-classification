import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaBell, FaUpload, FaPalette, FaUser, FaSave } from "react-icons/fa";
import BackButton from "./BackButton";

const Settings = () => {
  const [preferences, setPreferences] = useState({
    notification: true,
    autoUpload: false,
    theme: "light",
  });

  // Update theme class on body
  useEffect(() => {
    document.body.className = preferences.theme === "dark" ? "dark" : "light";
  }, [preferences.theme]);

  const handleToggle = (key) => {
    setPreferences((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleThemeChange = (event) => {
    setPreferences((prev) => ({ ...prev, theme: event.target.value }));
  };

  return (
    <div className="p-6 md:p-10 max-w-4xl mx-auto">
      <div className="mb-6">
        <BackButton />
      </div>

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-gray-200 mb-2">
          Settings
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
          Customize your application preferences and configurations
        </p>
      </motion.div>

      {/* Settings Section */}
      <div className="space-y-6">
        {/* Notification Toggle */}
        <motion.div
          className="flex items-center justify-between p-6 bg-white dark:bg-gray-800 shadow-lg rounded-xl border border-gray-200 dark:border-gray-700"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          whileHover={{ scale: 1.02 }}
        >
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
              <FaBell className="text-blue-600 dark:text-blue-400 text-2xl" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
                Notifications
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Enable or disable email and in-app notifications
              </p>
            </div>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={preferences.notification}
              onChange={() => handleToggle("notification")}
              className="sr-only peer"
            />
            <div className="w-14 h-7 bg-gray-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-600 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
          </label>
        </motion.div>

        {/* Auto-Upload Toggle */}
        <motion.div
          className="flex items-center justify-between p-6 bg-white dark:bg-gray-800 shadow-lg rounded-xl border border-gray-200 dark:border-gray-700"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          whileHover={{ scale: 1.02 }}
        >
          <div className="flex items-center gap-4">
            <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-lg">
              <FaUpload className="text-green-600 dark:text-green-400 text-2xl" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
                Auto Upload
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Automatically upload new files to the server
              </p>
            </div>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={preferences.autoUpload}
              onChange={() => handleToggle("autoUpload")}
              className="sr-only peer"
            />
            <div className="w-14 h-7 bg-gray-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 dark:peer-focus:ring-green-800 rounded-full peer dark:bg-gray-600 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all dark:border-gray-600 peer-checked:bg-green-600"></div>
          </label>
        </motion.div>

        {/* Theme Selection */}
        <motion.div
          className="p-6 bg-white dark:bg-gray-800 shadow-lg rounded-xl border border-gray-200 dark:border-gray-700"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          whileHover={{ scale: 1.02 }}
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
              <FaPalette className="text-purple-600 dark:text-purple-400 text-2xl" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
                Theme
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Choose your preferred appearance
              </p>
            </div>
          </div>
          <select
            className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-gray-200 focus:ring-2 focus:ring-purple-500 transition-all"
            value={preferences.theme}
            onChange={handleThemeChange}
          >
            <option value="light">Light</option>
            <option value="dark">Dark</option>
            <option value="system">System Default</option>
          </select>
        </motion.div>

        {/* Profile Section */}
        <motion.div
          className="p-6 bg-white dark:bg-gray-800 shadow-lg rounded-xl border border-gray-200 dark:border-gray-700"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.4 }}
          whileHover={{ scale: 1.02 }}
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
              <FaUser className="text-orange-600 dark:text-orange-400 text-2xl" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
                Profile Settings
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Manage your account information
              </p>
            </div>
          </div>
          <button className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-lg font-semibold transition-all">
            <FaSave />
            Save Changes
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default Settings;
