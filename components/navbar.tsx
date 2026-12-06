"use client";
import React from "react";
import {useState} from "react";


function Navbar() {
    const [darkMode, setDarkMode] = useState(false);
    const handleTheame = () => {
        setDarkMode(!darkMode);
    };
  return (
      <header className="flex items-center justify-between px-6 py-4 bg-[#0f172a]">
        <div className="flex items-center gap-2 h-8">
          <img
            src="/main_logo.png"
            alt="WeatherNova logo"
            width={180}
            height={80}
          />
        </div>

          <button className="flex items-center justify-center w-9 h-9 rounded-sm bg-[#1B2836]" onClick={handleTheame}>
            
            {/* Sun */}
            {darkMode ? (
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="12" cy="12" r="4" fill="currentColor" />
            <path
              d="M12 2V4M12 20V22M4.93 4.93L6.34 6.34M17.66 17.66L19.07 19.07M2 12H4M20 12H22M4.93 19.07L6.34 17.66M17.66 6.34L19.07 4.93"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          ) : (
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M21 12.79A9 9 0 1 1 11.21 3
              7 7 0 0 0 21 12.79Z"
              fill="currentColor"
            />
          </svg>
          )}
          </button>
      </header>
  );
}

export default Navbar;
