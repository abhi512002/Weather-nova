"use client";
import React from "react";
import { useState, useRef } from "react";


export const Forecast = () => {
  const [scrollPosition, setScrollPosition] = useState(0);
  const scrollcontainerRef = useRef<HTMLDivElement>(null);
  console.log("-------------------->>", scrollcontainerRef.current?.scrollLeft);

  const handlescrollRight = () => {
    scrollcontainerRef.current?.scrollBy({
      left: 172,
      behavior: "smooth",
    });
  };

  const handlescrollLeft = () => {
    scrollcontainerRef.current?.scrollBy({
      left: -172,
      behavior: "smooth",
    });
  };


  const handleScroll = () => {
    if (scrollcontainerRef.current) {
      const element = scrollcontainerRef.current;

      const maxScroll = element.scrollWidth - element.clientWidth;
      const currentscroll = element.scrollLeft;

      const scrollPercentage = (currentscroll / maxScroll) * 100;
      setScrollPosition(scrollPercentage);
    }
  };

  return (
    <section className="bg-[#F8FBFF] rounded-xl h-[180px] mx-[10px] my-[25px] overflow-hidden md:mx-auto md:h-[198px] md:w-[750px] lg:h-[220px] lg:w-[1000px]">
      <div className="flex flex-row justify-between items-center mx-[10px] pt-[5px] mb-[5px] md:px-[3px]">
        <p className="text-[16px] font-semibold text-[#102A43]">
          10 Days Forecast
        </p>
        <div className="flex flex-row justify-center items-center gap-[10px]">
          <p className="text-[12px] font-medium text-[#1683E8]"> View more </p>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#1683E8"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M4 12h16" />
            <path d="m14 6 6 6-6 6" />
          </svg>
        </div>
      </div>

      <div className="flex flex-row items-center gap-[10px] w-[97%] mx-[10px] lg:w-[98%]">
        <button
          className=" hidden md:flex md:justify-center md:item-center"
          onClick={handlescrollLeft}
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle
              cx="14"
              cy="14"
              r="11.5"
              stroke="#60A5FA"
              strokeWidth="1.2"
            />
            <path
              d="M16 9L11 14L16 19"
              stroke="#80A5FA"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <div
          ref={scrollcontainerRef}
          onScroll={handleScroll}
          className="forecast-scroll flex flex-row items-center gap-[8px] overflow-x-auto min-w-0 flex-1 py-[3px] md:gap-[2px]"
        >
          <div className="shrink-0 flex flex-col justify-center items-center gap-[5px] h-[130px] w-[115px] m-[5px] p-[0px] rounded-[10px] border border-[#D8E8F7] bg-[#F3F8FD] md:m-[3px] md:h-[130px] md:w-[130px] lg:h-[150px] lg:w-[150px]">
            <p className="text-[14px] font-semibold text-[#102A43] md:text-[16px]">
              Today
            </p>
            <div>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#FFD21F"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="md:w-[32px] md:h-[32px] lg:w-[40px] lg:h-[40px]"
              >
                <circle cx="12" cy="12" r="4" fill="#FFD21F" />

                <line x1="12" y1="2" x2="12" y2="5" />
                <line x1="12" y1="19" x2="12" y2="22" />
                <line x1="4.93" y1="4.93" x2="7.05" y2="7.05" />
                <line x1="16.95" y1="16.95" x2="19.07" y2="19.07" />
                <line x1="2" y1="12" x2="5" y2="12" />
                <line x1="19" y1="12" x2="22" y2="12" />
                <line x1="4.93" y1="19.07" x2="7.05" y2="16.95" />
                <line x1="16.95" y1="7.05" x2="19.07" y2="4.93" />
              </svg>
            </div>
            <p className="text-[14px] font-semibold text-[#102A43] md:text-[15px]">
              <span className="text-[#102A43]">32°</span>/
              <span className="text-[#6B8299]">24°</span>
            </p>
            <p className="text-[12px] font-semibold text-[#49657D] mt[3px] md:text-[14px]">
              Sunny
            </p>
          </div>

          <div className="shrink-0 flex flex-col justify-center items-center gap-[5px] h-[130px] w-[115px] m-[5px] p-[0px] rounded-[10px] border border-[#D8E8F7] bg-[#F3F8FD] md:m-[3px] md:h-[130px] md:w-[130px] lg:h-[150px] lg:w-[150px]">
            <p className="text-[14px] font-semibold text-[#102A43] md:text-[16px]">
              Sat
            </p>
            <div>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                viewBox="0 0 28 28"
                fill="none"
                className="md:w-[32px] md:h-[32px] lg:w-[40px] lg:h-[40px]"
              >
                {/* Cloud */}
                <path
                  d="M6 15.5C6 12.46 8.46 10 11.5 10
                     C12.55 10 13.52 10.42 14.3 11.1
                     C15.2 9.25 17.05 8 19.2 8
                     C22.18 8 24.6 10.42 24.6 13.4
                     C24.6 13.55 24.59 13.7 24.58 13.85
                     C25.8 14.25 26.7 15.4 26.7 16.75
                     C26.7 18.55 25.25 20 23.45 20
                     H10.5
                     C8.01 20 6 17.99 6 15.5Z"
                  fill="#8FC5F5"
                />

                {/* Rain drops */}
                <path
                  d="M10 23L9 25"
                  stroke="#1683E8"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />

                <path
                  d="M15 23L14 25"
                  stroke="#1683E8"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />

                <path
                  d="M20 23L19 25"
                  stroke="#1683E8"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <p className="text-[14px] font-semibold text-[#102A43] md:text-[15px]">
              <span className="text-[#102A43]">32°</span>/
              <span className="text-[#6B8299]">24°</span>
            </p>
            <p className="text-[12px] font-semibold text-[#49657D] mt[3px] md:text-[14px]">
              Rain
            </p>
          </div>

          <div className="shrink-0 flex flex-col justify-center items-center gap-[5px] h-[130px] w-[115px] m-[5px] p-[0px] rounded-[10px] border border-[#D8E8F7] bg-[#F3F8FD] md:m-[3px] md:h-[130px] md:w-[130px] lg:h-[150px] lg:w-[150px]">
            <p className="text-[14px] font-semibold text-[#102A43] md:text-[16px]">
              Sun
            </p>
            <div>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                viewBox="0 0 28 28"
                fill="none"
                className="md:w-[32px] md:h-[32px] lg:w-[40px] lg:h-[40px]"
              >
                {/* Sun */}
                <circle cx="9" cy="9" r="4" fill="#FFD21F" />

                <path
                  d="M9 2.5V4M2.5 9H4M4.4 4.4L5.5 5.5M13.6 4.4L12.5 5.5"
                  stroke="#FFD21F"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />

                {/* Cloud */}
                <path
                  d="M7 19.5C7 16.74 9.24 14.5 12 14.5
                     C13 14.5 13.94 14.79 14.73 15.3
                     C15.55 13.75 17.18 12.7 19.05 12.7
                     C21.76 12.7 23.95 14.89 23.95 17.6
                     C23.95 17.67 23.95 17.74 23.94 17.81
                     C25.02 18.25 25.75 19.3 25.75 20.5
                     C25.75 22.16 24.41 23.5 22.75 23.5
                     H11C8.79 23.5 7 21.71 7 19.5Z"
                  fill="#8FC5F5"
                />
              </svg>
            </div>
            <p className="text-[14px] font-semibold text-[#102A43] md:text-[15px]">
              <span className="text-[#102A43]">32°</span>/
              <span className="text-[#6B8299]">24°</span>
            </p>
            <p className="text-[12px] font-semibold text-[#49657D] mt[3px] md:text-[14px]">
              Cloudy
            </p>
          </div>

          <div className="shrink-0 flex flex-col justify-center items-center gap-[5px] h-[130px] w-[115px] m-[5px] p-[0px] rounded-[10px] border border-[#D8E8F7] bg-[#F3F8FD] md:m-[3px] md:h-[130px] md:w-[130px] lg:h-[150px] lg:w-[150px]">
            <p className="text-[14px] font-semibold text-[#102A43] md:text-[16px]">
              Mon
            </p>
            <div>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#FFD21F"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="md:w-[32px] md:h-[32px] lg:w-[40px] lg:h-[40px]"
              >
                <circle cx="12" cy="12" r="4" fill="#FFD21F" />

                <line x1="12" y1="2" x2="12" y2="5" />
                <line x1="12" y1="19" x2="12" y2="22" />
                <line x1="4.93" y1="4.93" x2="7.05" y2="7.05" />
                <line x1="16.95" y1="16.95" x2="19.07" y2="19.07" />
                <line x1="2" y1="12" x2="5" y2="12" />
                <line x1="19" y1="12" x2="22" y2="12" />
                <line x1="4.93" y1="19.07" x2="7.05" y2="16.95" />
                <line x1="16.95" y1="7.05" x2="19.07" y2="4.93" />
              </svg>
            </div>
            <p className="text-[14px] font-semibold text-[#102A43] md:text-[15px]">
              <span className="text-[#102A43]">32°</span>/
              <span className="text-[#6B8299]">24°</span>
            </p>
            <p className="text-[12px] font-semibold text-[#49657D] mt[3px] md:text-[14px]">
              Rain
            </p>
          </div>

          <div className="shrink-0 flex flex-col justify-center items-center gap-[5px] h-[130px] w-[115px] m-[5px] p-[0px] rounded-[10px] border border-[#D8E8F7] bg-[#F3F8FD] md:m-[3px] md:h-[130px] md:w-[130px] lg:h-[150px] lg:w-[150px]">
            <p className="text-[14px] font-semibold text-[#102A43] md:text-[16px]">
              Tues
            </p>
            <div>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#FFD21F"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="md:w-[32px] md:h-[32px] lg:w-[40px] lg:h-[40px]"
              >
                <circle cx="12" cy="12" r="4" fill="#FFD21F" />

                <line x1="12" y1="2" x2="12" y2="5" />
                <line x1="12" y1="19" x2="12" y2="22" />
                <line x1="4.93" y1="4.93" x2="7.05" y2="7.05" />
                <line x1="16.95" y1="16.95" x2="19.07" y2="19.07" />
                <line x1="2" y1="12" x2="5" y2="12" />
                <line x1="19" y1="12" x2="22" y2="12" />
                <line x1="4.93" y1="19.07" x2="7.05" y2="16.95" />
                <line x1="16.95" y1="7.05" x2="19.07" y2="4.93" />
              </svg>
            </div>
            <p className="text-[14px] font-semibold text-[#102A43] md:text-[15px]">
              <span className="text-[#102A43]">32°</span>/
              <span className="text-[#6B8299]">24°</span>
            </p>
            <p className="text-[12px] font-semibold text-[#49657D] mt[3px] md:text-[14px]">
              Rain
            </p>
          </div>

          <div className="shrink-0 flex flex-col justify-center items-center gap-[5px] h-[130px] w-[115px] m-[5px] p-[0px] rounded-[10px] border border-[#D8E8F7] bg-[#F3F8FD] md:m-[3px] md:h-[130px] md:w-[130px] lg:h-[150px] lg:w-[150px]">
            <p className="text-[14px] font-semibold text-[#102A43] md:text-[16px]">
              Tues
            </p>
            <div>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#FFD21F"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="md:w-[32px] md:h-[32px] lg:w-[40px] lg:h-[40px]"
              >
                <circle cx="12" cy="12" r="4" fill="#FFD21F" />

                <line x1="12" y1="2" x2="12" y2="5" />
                <line x1="12" y1="19" x2="12" y2="22" />
                <line x1="4.93" y1="4.93" x2="7.05" y2="7.05" />
                <line x1="16.95" y1="16.95" x2="19.07" y2="19.07" />
                <line x1="2" y1="12" x2="5" y2="12" />
                <line x1="19" y1="12" x2="22" y2="12" />
                <line x1="4.93" y1="19.07" x2="7.05" y2="16.95" />
                <line x1="16.95" y1="7.05" x2="19.07" y2="4.93" />
              </svg>
            </div>
            <p className="text-[14px] font-semibold text-[#102A43] md:text-[15px]">
              <span className="text-[#102A43]">32°</span>/
              <span className="text-[#6B8299]">24°</span>
            </p>
            <p className="text-[12px] font-semibold text-[#49657D] mt[3px] md:text-[14px]">
              Rain
            </p>
          </div>

          <div className="shrink-0 flex flex-col justify-center items-center gap-[5px] h-[130px] w-[115px] m-[5px] p-[0px] rounded-[10px] border border-[#D8E8F7] bg-[#F3F8FD] md:m-[3px] md:h-[130px] md:w-[130px] lg:h-[150px] lg:w-[150px]">
            <p className="text-[14px] font-semibold text-[#102A43] md:text-[16px]">
              Wed
            </p>
            <div>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#FFD21F"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="md:w-[32px] md:h-[32px] lg:w-[40px] lg:h-[40px]"
              >
                <circle cx="12" cy="12" r="4" fill="#FFD21F" />

                <line x1="12" y1="2" x2="12" y2="5" />
                <line x1="12" y1="19" x2="12" y2="22" />
                <line x1="4.93" y1="4.93" x2="7.05" y2="7.05" />
                <line x1="16.95" y1="16.95" x2="19.07" y2="19.07" />
                <line x1="2" y1="12" x2="5" y2="12" />
                <line x1="19" y1="12" x2="22" y2="12" />
                <line x1="4.93" y1="19.07" x2="7.05" y2="16.95" />
                <line x1="16.95" y1="7.05" x2="19.07" y2="4.93" />
              </svg>
            </div>
            <p className="text-[14px] font-semibold text-[#102A43] md:text-[15px]">
              <span className="text-[#102A43]">32°</span>/
              <span className="text-[#6B8299]">24°</span>
            </p>
            <p className="text-[12px] font-semibold text-[#49657D] mt[3px] md:text-[14px]">
              Rain
            </p>
          </div>

          <div className="shrink-0 flex flex-col justify-center items-center gap-[5px] h-[130px] w-[115px] m-[5px] p-[0px] rounded-[10px] border border-[#D8E8F7] bg-[#F3F8FD] md:m-[3px] md:h-[130px] md:w-[130px] lg:h-[150px] lg:w-[150px]">
            <p className="text-[14px] font-semibold text-[#102A43] md:text-[16px]">
              Thir
            </p>
            <div>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#FFD21F"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="md:w-[32px] md:h-[32px] lg:w-[40px] lg:h-[40px]"
              >
                <circle cx="12" cy="12" r="4" fill="#FFD21F" />

                <line x1="12" y1="2" x2="12" y2="5" />
                <line x1="12" y1="19" x2="12" y2="22" />
                <line x1="4.93" y1="4.93" x2="7.05" y2="7.05" />
                <line x1="16.95" y1="16.95" x2="19.07" y2="19.07" />
                <line x1="2" y1="12" x2="5" y2="12" />
                <line x1="19" y1="12" x2="22" y2="12" />
                <line x1="4.93" y1="19.07" x2="7.05" y2="16.95" />
                <line x1="16.95" y1="7.05" x2="19.07" y2="4.93" />
              </svg>
            </div>
            <p className="text-[14px] font-semibold text-[#102A43] md:text-[15px]">
              <span className="text-[#102A43]">32°</span>/
              <span className="text-[#6B8299]">24°</span>
            </p>
            <p className="text-[12px] font-semibold text-[#49657D] mt[3px] md:text-[14px]">
              Rain
            </p>
          </div>

          <div className="shrink-0 flex flex-col justify-center items-center gap-[5px] h-[130px] w-[115px] m-[5px] p-[0px] rounded-[10px] border border-[#D8E8F7] bg-[#F3F8FD] md:m-[3px] md:h-[130px] md:w-[130px] lg:h-[150px] lg:w-[150px]">
            <p className="text-[14px] font-semibold text-[#102A43] md:text-[16px]">
              Fri
            </p>
            <div>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#FFD21F"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="md:w-[32px] md:h-[32px] lg:w-[40px] lg:h-[40px]"
              >
                <circle cx="12" cy="12" r="4" fill="#FFD21F" />

                <line x1="12" y1="2" x2="12" y2="5" />
                <line x1="12" y1="19" x2="12" y2="22" />
                <line x1="4.93" y1="4.93" x2="7.05" y2="7.05" />
                <line x1="16.95" y1="16.95" x2="19.07" y2="19.07" />
                <line x1="2" y1="12" x2="5" y2="12" />
                <line x1="19" y1="12" x2="22" y2="12" />
                <line x1="4.93" y1="19.07" x2="7.05" y2="16.95" />
                <line x1="16.95" y1="7.05" x2="19.07" y2="4.93" />
              </svg>
            </div>
            <p className="text-[14px] font-semibold text-[#102A43] md:text-[15px]">
              <span className="text-[#102A43]">32°</span>/
              <span className="text-[#6B8299]">24°</span>
            </p>
            <p className="text-[12px] font-semibold text-[#49657D] mt[3px] md:text-[14px]">
              Rain
            </p>
          </div>

          <div className="shrink-0 flex flex-col justify-center items-center gap-[5px] h-[130px] w-[115px] m-[5px] p-[0px] rounded-[10px] border border-[#D8E8F7] bg-[#F3F8FD] md:m-[3px] md:h-[130px] md:w-[130px] lg:h-[150px] lg:w-[150px]">
            <p className="text-[14px] font-semibold text-[#102A43] md:text-[16px]">
              Sat
            </p>
            <div>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#FFD21F"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="md:w-[32px] md:h-[32px] lg:w-[40px] lg:h-[40px]"
              >
                <circle cx="12" cy="12" r="4" fill="#FFD21F" />

                <line x1="12" y1="2" x2="12" y2="5" />
                <line x1="12" y1="19" x2="12" y2="22" />
                <line x1="4.93" y1="4.93" x2="7.05" y2="7.05" />
                <line x1="16.95" y1="16.95" x2="19.07" y2="19.07" />
                <line x1="2" y1="12" x2="5" y2="12" />
                <line x1="19" y1="12" x2="22" y2="12" />
                <line x1="4.93" y1="19.07" x2="7.05" y2="16.95" />
                <line x1="16.95" y1="7.05" x2="19.07" y2="4.93" />
              </svg>
            </div>
            <p className="text-[14px] font-semibold text-[#102A43] md:text-[15px]">
              <span className="text-[#102A43]">32°</span>/
              <span className="text-[#6B8299]">24°</span>
            </p>
            <p className="text-[12px] font-semibold text-[#49657D] mt[3px] md:text-[14px]">
              Rain
            </p>
          </div>
        </div>

        <button
          className=" hidden md:flex md:justify-center md:item-center"
          onClick={handlescrollRight}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
          >
            {/* Circle */}
            <circle
              cx="14"
              cy="14"
              r="11.5"
              stroke="#8FC5F5"
              strokeWidth="1.2"
            />

            {/* Right Arrow */}
            <path
              d="M12 9.5L16.5 14L12 18.5"
              stroke="#80A5FA"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      <div className="">
        <div className=" hidden w-[97%] h-[6px] bg-[#D8E8F7] mx-[10px] rounded-xl overflow-hidden md:block md:mt-[6px]">
          <div
            className="h-full bg-[#1683E8] transition-all duration-300"
            style={{ width: `${scrollPosition}%` }}
          ></div>
        </div>
      </div>
    </section>
  );
};
export default Forecast;
