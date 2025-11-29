import React, { useState } from "react";
import { FaUpload, FaCheckCircle, FaTimesCircle, FaDove, FaPlane } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";

const FileUpload = () => {
  const [file, setFile] = useState(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [previewUrl, setPreviewUrl] = useState("");
  const [progress, setProgress] = useState(0);
  const [history, setHistory] = useState([]);

  const handleFileChange = (event) => {
    const uploadedFile = event.target.files[0];
    if (uploadedFile) {
      setFile(uploadedFile);
      setResult(null);
      setError("");
      const url = URL.createObjectURL(uploadedFile);
      setPreviewUrl(url);
    }
  };

  const handleUploadClick = () => {
    document.getElementById("fileInput").click();
  };

  const handleDragOver = (event) => {
    event.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragOver(false);

    const droppedFile = event.dataTransfer.files[0];
    if (droppedFile) {
      setFile(droppedFile);
      setResult(null);
      setError("");
      const url = URL.createObjectURL(droppedFile);
      setPreviewUrl(url);
    }
  };

  // const handleSubmit = async () => {
  //   if (!file) {
  //     alert("Please select a file before uploading.");
  //     return;
  //   }
  
  //   const formData = new FormData();
  //   formData.append("file", file);
  
  //   setLoading(true);
  //   try {
  //     const response = await axios.post(
  //       "http://127.0.0.1:8000/getModelOutputs/",
  //       formData,
  //       { headers: { "Content-Type": "multipart/form-data" } }
  //     );
  
  //     console.log("API Response:", response.data);
  
  //     // Parse the response body
  //     const responseBody = JSON.parse(response.data.body);
  
  //     // Check for classifications
  //     const classifications = responseBody.class_probabilities || [];
  //     if (classifications.length === 0) {
  //       alert("No classification results found.");
  //       return;
  //     }
  
  //     // Map class probabilities to objects
  //     const mappedClassifications = classifications[0].map((probability, index) => ({
  //       label: Object.keys(responseBody)[index],
  //       score: probability,
  //     }));
  
  //     // Find the result with the highest score
  //     const maxClassification = mappedClassifications.reduce((max, curr) =>
  //       curr.score > max.score ? curr : max
  //     );
  
  //     console.log("Max Classification Result:", maxClassification);
  
  //     setResult(maxClassification);
  //   } catch (error) {
  //     console.error("Error uploading file:", error);
  //     alert(
  //       error.response?.data?.detail ||
  //         "Failed to classify the file. Please try again."
  //     );
  //   } finally {
  //     setLoading(false);
  //   }
  // };
  
  const handleSubmit = async () => {
    if (!file) {
      alert("Please select a file before uploading.");
      return;
    }
  
    const formData = new FormData();
    formData.append("file", file);
  
    setLoading(true);
    try {
      const baseUrl = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";
      const response = await axios.post(
        `${baseUrl}/getModelOutputs/`,
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
          onUploadProgress: (evt) => {
            if (evt.total) {
              setProgress(Math.round((evt.loaded * 100) / evt.total));
            }
          },
        }
      );

      console.log("API Response:", response.data);

      // Support both direct JSON and wrapped body JSON
      const payload = typeof response.data?.body === "string"
        ? JSON.parse(response.data.body)
        : response.data;

      const predictedClass = payload.predicted_class || payload?.result || "unknown";
      const probs = payload.class_probabilities || payload?.probabilities || [];
      const score = Array.isArray(probs) && probs.length > 0
        ? Math.max(...(Array.isArray(probs[0]) ? probs[0] : probs))
        : 0;

      const newResult = {
        predicted_class: predictedClass,
        score,
        timestamp: new Date().toLocaleTimeString(),
        filename: file.name,
      };
      setResult(newResult);
      setHistory(prev => [newResult, ...prev].slice(0, 10));
      setError("");
    } catch (error) {
      console.error("Error uploading file:", error);
      setError(
        error.response?.data?.detail ||
          "Failed to classify the file. Please try again."
      );
    } finally {
      setLoading(false);
      setProgress(0);
    }
  };
  
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-gray-200 mb-2">
            Upload & Classify
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Upload micro-Doppler signatures for instant bird/drone classification
          </p>
        </motion.div>

        {/* Main Grid Layout - 3 Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Upload Zone */}
          <motion.div
            className="lg:col-span-2 bg-white dark:bg-gray-800 shadow-xl rounded-2xl p-8 border border-gray-200 dark:border-gray-700"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-6 flex items-center gap-3">
              <FaUpload className="text-blue-500" />
              Upload Spectrogram
            </h2>

            {/* Drag & Drop Zone */}
            <motion.div
              className={`border-2 border-dashed rounded-xl p-12 text-center transition-all ${
                isDragOver
                  ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
                  : "border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700/50"
              }`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              whileHover={{ scale: 1.01 }}
            >
              <input
                type="file"
                id="fileInput"
                accept="image/*"
                className="hidden"
                onChange={handleFileChange}
              />

              <motion.div
                className="flex flex-col items-center gap-4"
                whileHover={{ scale: 1.05 }}
              >
                <div className="bg-blue-100 dark:bg-blue-900/40 p-6 rounded-full">
                  <FaUpload className="text-blue-500 text-5xl" />
                </div>
                <div>
                  <p className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-2">
                    {isDragOver ? "Drop file here" : "Drag & Drop your file"}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                    or click below to browse
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleUploadClick}
                    className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all"
                  >
                    Browse Files
                  </motion.button>
                </div>
                <p className="text-xs text-gray-400 dark:text-gray-500">
                  Supported: PNG, JPG • Max size: 10MB
                </p>
              </motion.div>
            </motion.div>

            {/* File Preview & Actions */}
            {file && (
              <motion.div
                className="mt-6 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-600"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <div className="flex items-start gap-4">
                  {previewUrl && (
                    <div className="w-full h-72 md:h-80 lg:h-96 rounded-xl overflow-hidden border-2 border-gray-300 dark:border-gray-600 shadow-md bg-black/5 dark:bg-white/5 flex items-center justify-center">
                      <img
                        src={previewUrl}
                        alt="preview"
                        className="w-full h-full object-contain"
                      />
                    </div>
                  )}
                  <div className="flex-1">
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Selected File</p>
                    <p className="font-semibold text-gray-800 dark:text-gray-200 text-lg mb-3 truncate">
                      {file.name}
                    </p>

                    {progress > 0 && (
                      <div className="mb-4">
                        <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mb-1">
                          <span>Uploading...</span>
                          <span>{progress}%</span>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-3 overflow-hidden">
                          <motion.div
                            className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full"
                            initial={{ width: 0 }}
                            animate={{ width: `${progress}%` }}
                            transition={{ duration: 0.3 }}
                          />
                        </div>
                      </div>
                    )}

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleSubmit}
                      disabled={loading}
                      className="px-6 py-3 bg-gradient-to-r from-green-500 to-teal-600 text-white rounded-lg font-semibold shadow-md hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {loading ? (
                        <span className="flex items-center gap-2">
                          <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          Classifying...
                        </span>
                      ) : (
                        "Classify Now"
                      )}
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Error Display */}
            {error && (
              <motion.div
                className="mt-6 bg-red-50 dark:bg-red-900/30 border-l-4 border-red-500 p-4 rounded-lg"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <div className="flex items-center gap-3">
                  <FaTimesCircle className="text-red-500 text-xl" />
                  <p className="text-red-800 dark:text-red-200 font-medium">{error}</p>
                </div>
              </motion.div>
            )}

            {/* Result Display */}
            {result && (
              <motion.div
                className="mt-6 bg-gradient-to-br from-green-50 to-emerald-100 dark:from-green-900/30 dark:to-emerald-900/30 border-l-4 border-green-500 rounded-xl p-6 shadow-lg"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <FaCheckCircle className="text-green-600 text-3xl" />
                  <h3 className="text-2xl font-bold text-green-800 dark:text-green-200">
                    Classification Complete
                  </h3>
                </div>
                <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-md">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Detected as</p>
                      <p className="text-3xl font-bold text-gray-800 dark:text-gray-200">
                        {result.predicted_class.charAt(0).toUpperCase() + result.predicted_class.slice(1)}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Confidence</p>
                      <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                        {(result.score * 100).toFixed(1)}%
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>

          {/* Right Column - History Sidebar */}
          <motion.div
            className="bg-white dark:bg-gray-800 shadow-xl rounded-2xl p-6 border border-gray-200 dark:border-gray-700 h-fit max-h-[800px]"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-6 flex items-center gap-2">
              <FaCheckCircle className="text-green-500" />
              Recent Results
            </h3>
            <div className="space-y-3 max-h-[680px] overflow-y-auto pr-2 custom-scrollbar">
              <AnimatePresence>
                {history.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="bg-gray-100 dark:bg-gray-700 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <FaUpload className="text-gray-400 text-3xl" />
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      No history yet
                    </p>
                    <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                      Upload and classify to see results
                    </p>
                  </div>
                ) : (
                  history.map((item, idx) => (
                    <motion.div
                      key={idx}
                      className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-600 shadow-sm hover:shadow-md transition-shadow"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          {item.predicted_class.toLowerCase().includes('bird') ? (
                            <div className="bg-green-100 dark:bg-green-900/40 p-2 rounded-full">
                              <FaDove className="text-green-600" />
                            </div>
                          ) : (
                            <div className="bg-red-100 dark:bg-red-900/40 p-2 rounded-full">
                              <FaPlane className="text-red-600" />
                            </div>
                          )}
                          <span className="font-bold text-gray-800 dark:text-gray-200">
                            {item.predicted_class.charAt(0).toUpperCase() + item.predicted_class.slice(1)}
                          </span>
                        </div>
                        <span className="text-xs text-gray-500 dark:text-gray-400 bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded">
                          {item.timestamp}
                        </span>
                      </div>
                      <p className="text-xs text-gray-600 dark:text-gray-400 truncate mb-2" title={item.filename}>
                        📄 {item.filename}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-500 dark:text-gray-400">Confidence</span>
                        <span className="text-sm font-bold text-blue-600 dark:text-blue-400">
                          {(item.score * 100).toFixed(1)}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-1.5 mt-2">
                        <div
                          className="bg-gradient-to-r from-blue-500 to-purple-600 h-1.5 rounded-full"
                          style={{ width: `${item.score * 100}%` }}
                        />
                      </div>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default FileUpload;