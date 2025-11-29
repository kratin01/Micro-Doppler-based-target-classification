import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  Link,
  useLocation,
} from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Header from "./components/Header";
import FileUpload from "./components/FileUpload";
import Dashboard from "./components/Dashboard";
import Statistics from "./components/Statistics";
import Reports from "./components/Reports";
import Settings from "./components/Settings";
import Support from "./components/Support";
import img1 from "../src/assets/drone.jpg";
import img2 from "../src/assets/bird.jpg";
import img3 from "../src/assets/bird2.jpg";
import img4 from "../src/assets/drone2.jpg";
import {
  SignedIn,
  SignedOut,
  SignInButton,
  UserButton,
} from "@clerk/clerk-react";

function AppContent() {
  // Rotating hero image (carousel-like change, fixed size)
  const images = [img1, img3, img4, img2];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [theme, setTheme] = useState("light"); // Theme state
  const location = useLocation(); // Get the current route

  // Update the theme class on the body element
  useEffect(() => {
    document.body.className = theme === "dark" ? "dark" : "light";
  }, [theme]);

  // Rotate the hero image every 2s
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [images.length]);

  const handleThemeChange = (newTheme) => {
    setTheme(newTheme);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col items-center justify-center px-6 relative">
      {/* Profile and Dashboard Buttons */}
      <SignedIn>
        <div className="absolute top-4 right-4 flex items-center space-x-4">
          <Link
            to="/dashboard"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75"
          >
            Dashboard
          </Link>
          <div style={{ transform: "scale(1.5)" }}>
            <UserButton />
          </div>
        </div>
      </SignedIn>

      {/* Conditionally Render Header */}
      {location.pathname !== "/dashboard" &&
        location.pathname !== "/dashboard/statistics" &&
        location.pathname !== "/dashboard/reports" &&
        location.pathname !== "/dashboard/settings" &&
        location.pathname !== "/dashboard/support" && <Header theme={theme} />}

      {/* Theme Selector */}
      <div className="absolute top-4 left-4">
        <select
          value={theme}
          onChange={(e) => handleThemeChange(e.target.value)}
          className="p-2 border rounded-md bg-white/70 dark:bg-gray-800 text-gray-800 dark:text-gray-200 backdrop-blur"
        >
          <option value="light">Light</option>
          <option value="dark">Dark</option>
          <option value="system">System Default</option>
        </select>
      </div>

      {/* Main Content */}
      <div>
        <Routes>
          {/* Protected Upload Route */}
          <Route
            path="/upload"
            element={
              <SignedIn>
                <div className="flex flex-col items-center mt-6 w-full">
                    <div className="w-full max-w-6xl mb-6">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={currentIndex}
                          initial={{ opacity: 0, scale: 0.98 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.98 }}
                          transition={{ duration: 0.6, ease: "easeInOut" }}
                          className="shadow-lg rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-700"
                          style={{
                            backgroundImage: `url(${images[currentIndex]})`,
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                            height: "320px"
                          }}
                        />
                      </AnimatePresence>
                    </div>
                  <FileUpload />
                </div>
              </SignedIn>
            }
          />

          {/* Dashboard Route */}
          <Route
            path="/dashboard"
            element={
              <SignedIn>
                <Dashboard />
              </SignedIn>
            }
          />

          {/* Statistics Route */}
          <Route
            path="/dashboard/statistics"
            element={
              <SignedIn>
                <Statistics />
              </SignedIn>
            }
          />

          {/* Reports Route */}
          <Route
            path="/dashboard/reports"
            element={
              <SignedIn>
                <Reports />
              </SignedIn>
            }
          />

          {/* Settings Route */}
          <Route
            path="/dashboard/settings"
            element={
              <SignedIn>
                <Settings />
              </SignedIn>
            }
          />

          {/* Support Route */}
          <Route
            path="/dashboard/support"
            element={
              <SignedIn>
                <Support />
              </SignedIn>
            }
          />

          {/* Default Redirect */}
          <Route path="*" element={<Navigate to="/upload" replace />} />
        </Routes>
      </div>

      {/* Fallback for signed-out users */}
      <SignedOut>
        <div className="text-center">
          <SignInButton />
        </div>
      </SignedOut>
    </div>
  );
}

// Main App Component
function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
