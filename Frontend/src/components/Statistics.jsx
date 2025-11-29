import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaClock, FaCheckCircle, FaDove, FaPlane } from "react-icons/fa";
import BackButton from "./BackButton";

const Statistics = () => {
  const [tableData, setTableData] = useState([]);

  useEffect(() => {
    // Generate random mock history data
    const mockData = Array.from({ length: 12 }, (_, i) => ({
      id: i + 1,
      timestamp: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toLocaleString(),
      classification: Math.random() > 0.5 ? "Bird" : "Drone",
      accuracy: (Math.random() * 10 + 90).toFixed(1) + "%",
      confidence: (Math.random() * 10 + 90).toFixed(1),
    }));
    setTableData(mockData);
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
          Classification History
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          View all past classification results and accuracy metrics
        </p>
      </motion.div>

      <motion.div
        className="bg-white dark:bg-gray-800 shadow-xl rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gradient-to-r from-blue-500 to-purple-600 text-white">
                <th className="p-4 text-left font-semibold">#</th>
                <th className="p-4 text-left font-semibold">Timestamp</th>
                <th className="p-4 text-left font-semibold">Classification</th>
                <th className="p-4 text-left font-semibold">Accuracy</th>
                <th className="p-4 text-left font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {tableData.map((row, idx) => (
                <motion.tr
                  key={row.id}
                  className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                >
                  <td className="p-4 text-gray-800 dark:text-gray-300 font-medium">{row.id}</td>
                  <td className="p-4 text-gray-600 dark:text-gray-400 flex items-center gap-2">
                    <FaClock className="text-gray-500" />
                    {row.timestamp}
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      {row.classification === "Bird" ? (
                        <FaDove className="text-green-500" />
                      ) : (
                        <FaPlane className="text-red-500" />
                      )}
                      <span className="font-semibold text-gray-800 dark:text-gray-200">
                        {row.classification}
                      </span>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2 max-w-[100px]">
                        <div
                          className="bg-gradient-to-r from-green-400 to-blue-500 h-2 rounded-full"
                          style={{ width: row.accuracy }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{row.accuracy}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 text-sm font-medium">
                      <FaCheckCircle />
                      Completed
                    </span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
};

export default Statistics;
