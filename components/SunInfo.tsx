"use client";
import React from "react";

export const SunInfo = () => {
  return (
    <div className="flex flex-row justify-around items-center gap-[10px] px-[3px] py-[4px] md:px-[3px] md:py[3px]lg:px-[1px] lg:py-[3px]">
      <div className="flex flex-row justify-start items-center gap-[10px]">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#ffb41f"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Sun */}
          <path d="M12 3v3" />
          <path d="M5.64 6.64l2.12 2.12" />
          <path d="M3 12h3" />
          <path d="M18 12h3" />
          <path d="M16.24 8.76l2.12-2.12" />

          {/* Sun */}
          <path d="M8 13a4 4 0 0 1 8 0" />

          {/* Horizon */}
          <path d="M3 16h18" />
          <path d="M6 20h12" />
        </svg>

        <div>
          <p className="text-[13px] font-semibold text-white lg:text-[16px]">
            Sunrise
          </p>
          <p className="text-[11px] font-normal text-white">00:00:00 AM</p>
        </div>
      </div>

      <div className="w-[1px] h-[20px] bg-white"></div>

      <div className="flex flex-row justify-start items-center gap-[10px]">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#ff621f"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Sun */}
          <path d="M12 3v3" />
          <path d="M5.64 6.64l2.12 2.12" />
          <path d="M3 12h3" />
          <path d="M18 12h3" />
          <path d="M16.24 8.76l2.12-2.12" />

          {/* Sun */}
          <path d="M8 13a4 4 0 0 1 8 0" />

          {/* Horizon */}
          <path d="M3 16h18" />
          <path d="M6 20h12" />
        </svg>

        <div>
          <p className="text-[13px] font-semibold text-white lg:text-[16px]">
            Sunset
          </p>
          <p className="text-[11px] font-normal text-white">00:00:00 PM</p>
        </div>
      </div>
    </div>
  );
};
export default SunInfo;
