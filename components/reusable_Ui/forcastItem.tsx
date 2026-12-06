"use client";
import React from "react";
import { useState, useRef } from "react";
import { GetAqiStatus } from "@/utils/aqiStatus";
import WeatherIcon from "../reusable_Ui/weatherIcon";

export type aqiForcastday = {
    day: string;
    date: string;
    aqi: number;
    pm25: number;
};

export type weatherForcastday = {
    day: string;
    temp_high: number;
    temp_low: number;
    condition: string;
};

// type commmonprops = {
//     title: string;
// };

type ForcastProps =
    |{ type: "aqi"; data: aqiForcastday[] }
    | { type: "weather"; data: weatherForcastday[] };

export default function ForcastItem(props: ForcastProps) {
    const { type, data } = props;

    const title = type == "aqi" ? "7 Days Forecast" : "10 Days Forecast";

    const [scrollPosition, setScrollPosition] = useState(0);
    const scrollcontainerRef = useRef<HTMLDivElement>(null);

    const handlescrollRight = () => {
        scrollcontainerRef.current?.scrollBy({
            left: 50,
            behavior: "smooth",
        });
    };

    const handlescrollLeft = () => {
        scrollcontainerRef.current?.scrollBy({
            left: -50,
            behavior: "smooth",
        });
    };

    const handleScroll = () => {
        if (scrollcontainerRef.current) {
            const element = scrollcontainerRef.current;

            const maxScroll = element.scrollWidth - element.clientWidth;
            
            const currentscroll = element.scrollLeft;
            // console.log("element.scrollLeft", element.scrollLeft);

            const scrollPercentage = (currentscroll / maxScroll) * 100;
            setScrollPosition(scrollPercentage);
        }
    };
    // console.log("scrollPosition", scrollPosition);
    

    return (
        <section className="bg-[#F8FBFF] rounded-xl h-[180px] mx-[10px] my-[25px] overflow-hidden md:mx-auto md:h-[198px] md:w-[750px] lg:h-[220px] lg:w-[1000px]">
            <div className="flex flex-row justify-between items-center mx-[10px] pt-[5px] mb-[5px] md:px-[3px]">
                <p className="text-[16px] font-semibold text-[#102A43]">{title}</p>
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
                    {type === "aqi" &&
                        data.map((item, index) => {
                            const status = GetAqiStatus(item.aqi);

                            return (
                                <div
                                    key={`${item.day}-${item.date}-${index}`}
                                    className="shrink-0 flex flex-col justify-center items-center gap-[5px] h-[130px] w-[115px] m-[5px] p-[0px] rounded-[10px] border border-[#D8E8F7] bg-[#F3F8FD] md:m-[3px] md:h-[130px] md:w-[130px] lg:h-[150px] lg:w-[150px]"
                                >
                                    <div className="text-center">
                                        <p className="text-sm font-semibold text-[#102A43]">
                                            {item.day}
                                        </p>
                                        <p className="mt-1 text-sm text-[#49657D]">
                                            {item.date}
                                        </p>
                                    </div>

                                    <div
                                        className={`flex size-11 items-center justify-center rounded-full border-2 text-[#102A43] font-bold ${status.circle}`}
                                    >
                                        {item.aqi}
                                    </div>

                                    <span
                                        className={`rounded-full px-3 py-1 text-xs font-semibold ${status.badge} ${status.color}`}
                                    >
                                        {status.label}
                                    </span>

                                    <p className="text-xs text-[#49657D]">
                                        PM2.5: {item.pm25}
                                    </p>
                                </div>
                            );
                        })}

                    {type === "weather" && data.map((item, index) => (
                        <div
                            key={`${item.day}-${index}`}
                            className="shrink-0 flex flex-col justify-center items-center gap-[5px] h-[130px] w-[115px] m-[5px] p-[0px] rounded-[10px] border border-[#D8E8F7] bg-[#F3F8FD] md:m-[3px] md:h-[130px] md:w-[130px] lg:h-[150px] lg:w-[150px]">
                            <p className="text-[14px] font-semibold text-[#102A43] md:text-[16px]">
                                {item.day}
                            </p>
                            <div>
                                <WeatherIcon condition={item.condition} size={40} />
                            </div>
                            <p className="text-[14px] font-semibold text-[#102A43] md:text-[15px]">
                                <span className="text-[#102A43]">{item.temp_high}</span>/
                                <span className="text-[#6B8299]">{item.temp_low}</span>
                            </p>
                            <p className="text-[12px] font-semibold text-[#49657D] mt[3px] md:text-[14px]">
                                Rain
                            </p>
                        </div>
                    ))}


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
}
