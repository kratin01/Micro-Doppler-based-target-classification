import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaChartLine, FaFileAlt, FaCog, FaHeadset, FaDove, FaPlane, FaCloudUploadAlt } from "react-icons/fa";

function Dashboard() {
  const [stats, setStats] = useState({
    totalClassifications: 0,
    birdDetections: 0,
    droneDetections: 0,
    avgAccuracy: 0,
  });

  useEffect(() => {
    // Generate random mock data
    setStats({
      totalClassifications: Math.floor(Math.random() * 500) + 100,
      birdDetections: Math.floor(Math.random() * 200) + 50,
      droneDetections: Math.floor(Math.random() * 200) + 50,
      avgAccuracy: (Math.random() * 5 + 94).toFixed(1),
    });
  }, []);

  const cards = [
    { icon: FaCloudUploadAlt, title: "Upload", description: "Upload new spectrogram", link: "/upload", color: "blue" },
    { icon: FaChartLine, title: "History", description: "View classification history", link: "/dashboard/statistics", color: "green" },
    { icon: FaFileAlt, title: "Reports", description: "Access detailed reports", link: "/dashboard/reports", color: "purple" },
    { icon: FaCog, title: "Settings", description: "Manage account settings", link: "/dashboard/settings", color: "orange" },
    { icon: FaHeadset, title: "Support", description: "Contact support", link: "/dashboard/support", color: "red" },
  ];

  const statCards = [
    { label: "Total Classifications", value: stats.totalClassifications, icon: FaChartLine, color: "bg-blue-500" },
    { label: "Bird Detections", value: stats.birdDetections, icon: FaDove, color: "bg-green-500" },
    { label: "Drone Detections", value: stats.droneDetections, icon: FaPlane, color: "bg-red-500" },
    { label: "Avg Accuracy", value: `${stats.avgAccuracy}%`, icon: FaChartLine, color: "bg-purple-500" },
  ];

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-gray-200 mb-2">
          Dashboard
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
          Monitor your classification activity and insights
        </p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {statCards.map((stat, idx) => (
          <motion.div
            key={idx}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            whileHover={{ scale: 1.05, boxShadow: "0 10px 30px rgba(0,0,0,0.15)" }}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</p>
                <p className="text-3xl font-bold text-gray-800 dark:text-gray-200 mt-1">{stat.value}</p>
              </div>
              <div className={`${stat.color} text-white p-4 rounded-full`}>
                <stat.icon size={24} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        {cards.map((card, idx) => (
          <Link key={idx} to={card.link}>
            <motion.div
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700 hover:shadow-2xl transition-shadow"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 + idx * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <div className={`text-${card.color}-500 mb-4`}>
                <card.icon size={40} />
              </div>
              <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200">{card.title}</h2>
              <p className="text-gray-600 dark:text-gray-400 mt-2">{card.description}</p>
            </motion.div>
          </Link>
        ))}
      </div>

      {/* Recent Activity Chart Placeholder */}
      <motion.div
        className="mt-10 bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.8 }}
      >
        <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mb-4">Recent Activity</h3>
        <div className="h-64 flex items-center justify-center bg-gray-100 dark:bg-gray-700 rounded-lg">
          <p className="text-gray-500 dark:text-gray-400">Chart visualization coming soon...</p>
        </div>
      </motion.div>
    </div>
  );
}

export default Dashboard;
