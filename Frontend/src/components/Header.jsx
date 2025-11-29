import React from "react";

function Header() {
  return (
    <>
      <header className="text-center mb-8 mt-10">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-gray-200">
          <span className="text-blue-600">Micro-Doppler</span> Signature Classification
        </h1>
        <p className="text-base md:text-lg text-gray-600 dark:text-gray-400 mt-3">
          Upload spectrograms to classify <span className="font-semibold">Bird</span>, <span className="font-semibold">Drone</span>, or <span className="font-semibold">Bird+Drone</span>
        </p>
      </header>
    </>
  );
}

export default Header;
