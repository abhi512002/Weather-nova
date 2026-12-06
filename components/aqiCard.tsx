import React from "react";

export const AqiCard = () => {
  return (
    <div className="mx-auto w-full min-w-0 md:mx-0 md:flex-1 md:w-[55%]">
      <div className="flex min-h-[250px] w-full flex-col items-start justify-center rounded-xl bg-[#0878C9]/85 p-3">
        {/* Location and AQI content */}
        <div className="flex flex-col justify-start items-center gap-[3px] text-[#ffffff]">
          <div className="flex flex-row justify-start items-start gap-[7px]">
            <span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-[20px] h-[20px] md:w-[24px] md:h-[24px] lg:w-[28px] lg:h-[28px]"
              >
                <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
            </span>
            <div className="text-[14px] md:text-[18px] lg:text-[20px] font-semibold text-white leading-7 whitespace-nowrap">
              <p>New Delhi India</p>
            </div>
          </div>
          <div className="text-[10px] md:text-[14px] font-normal text-[#DCEEFF]">
            <p>today 12:30 PM</p>
          </div>
        </div>

        <div>
          <svg
  xmlns="http://www.w3.org/2000/svg"
  width="200"
  height="100"
  viewBox="0 0 200 100"
>
  <circle
    cx="50"
    cy="50"
    r="30"
    fill="green"
  />
</svg>
        </div>
      </div>
    </div>
  );
};
