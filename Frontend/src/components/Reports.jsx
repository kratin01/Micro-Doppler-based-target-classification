import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaFileAlt, FaDownload, FaEye, FaDove, FaPlane } from "react-icons/fa";
import BackButton from "./BackButton";

const Reports = () => {
  const [reportData, setReportData] = useState([]);

  useEffect(() => {
    // Generate random mock reports
    const mockReports = Array.from({ length: 8 }, (_, i) => ({
      id: i + 1,
      date: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toLocaleDateString(),
      fileName: `signal_${String(i + 1).padStart(3, '0')}.png`,
      classification: Math.random() > 0.5 ? "Bird" : "Drone",
      accuracy: (Math.random() * 10 + 90).toFixed(1) + "%",
      details: Math.random() > 0.5
        ? "Detected consistent motion signature with characteristic patterns."
        : "Observed periodic flapping motion indicative of organic flight.",
    }));
    setReportData(mockReports);
  }, []);

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto">
      <div className="mb-6">
        <BackButton />
      </div>

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-gray-200 mb-2">
          Classification Reports
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
          Detailed reports of recent micro-Doppler signature classifications
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reportData.map((report, idx) => (
          <motion.div
            key={report.id}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700 hover:shadow-2xl transition-all"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
            whileHover={{ y: -5 }}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                {report.classification === "Bird" ? (
                  <FaDove className="text-green-500 text-2xl" />
                ) : (
                  <FaPlane className="text-red-500 text-2xl" />
                )}
                <span className="font-bold text-xl text-gray-800 dark:text-gray-200">
                  {report.classification}
                </span>
              </div>
              <span className="text-sm text-gray-500 dark:text-gray-400">{report.date}</span>
            </div>

            <div className="mb-4">
              <p className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2">
                <FaFileAlt />
                {report.fileName}
              </p>
            </div>

            <div className="mb-4">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-gray-600 dark:text-gray-400">Accuracy</span>
                <span className="text-sm font-semibold text-gray-800 dark:text-gray-200">{report.accuracy}</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full"
                  style={{ width: report.accuracy }}
                ></div>
              </div>
            </div>

            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{report.details}</p>

            <div className="flex gap-2">
              <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm transition-colors">
                <FaEye /> View
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg text-sm transition-colors">
                <FaDownload /> Export
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Reports;
