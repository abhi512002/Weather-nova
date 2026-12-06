import React from "react";

export const Footer = () => {
  return (
    <footer className="bg-[#062B50]/70 text-white mt-auto max-h-[120px] md:h-[80px] lg:h-[90px]">
      <div className="flex flex-row justify-between items-center gap-[5px] p-[10px] md:px-[15px] md:py-[10px] lg:px-[30px] lg:py-[15px]">
        <div className="flex flex-col justify-between items-center gap-[7px] md:flex-row md:justify-start md:items-center md:gap-[10px]">
          <div>
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              className="md:w-[36px] md:h-[36px] lg:w-[40px] lg:h-[40px] "
            >
              <circle cx="12" cy="12" r="12" fill="#16395D" />
              <image href="thunder.svg" />
            </svg>
          </div>
          <div className="flex flex-col justify-start items-start gap-[2px]">
            <p className="text-[11px] font-semibold leading-[20px] text-[#FFFFFF] md:text-[16px] lg:text-[18px]">
              Real time data
            </p>
            <p className="text-[9px] font-normal leading-[14px] text-[#B8C9D9] md:text-[14px]">
              accurate & uptodate
            </p>
          </div>
        </div>

        <div className="w-[1px] h-[60px] bg-white/40"></div>

        <div className="flex flex-col justify-between items-center gap-[7px] md:flex-row md:justify-start md:items-center md:gap-[10px]">
          <div>
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              className="md:w-[36px] md:h-[36px] lg:w-[40px] lg:h-[40px] "
            >
              <circle cx="12" cy="12" r="12" fill="#16395D" />
              <image href="calender.svg" />
            </svg>
          </div>
          <div className="flex flex-col justify-start items-start gap-[2px]">
            <p className="text-[11px] font-semibold leading-[20px] text-[#FFFFFF] md:text-[16px] lg:text-[18px]">
              Real time data
            </p>
            <p className="text-[9px] font-normal leading-[14px] text-[#B8C9D9] md:text-[14px]">
              accurate & uptodate
            </p>
          </div>
        </div>

        <div className="w-[1px] h-[60px] bg-white/40"></div>

        <div className="flex flex-col justify-between items-center gap-[7px] md:flex-row md:justify-start md:items-center md:gap-[10px]">
          <div>
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              className="md:w-[36px] md:h-[36px] lg:w-[40px] lg:h-[40px] "
            >
              <circle cx="12" cy="12" r="12" fill="#16395D" />
              <image href="location.svg" />
            </svg>
          </div>
          <div className="flex flex-col justify-start items-start gap-[2px]">
            <p className="text-[11px] font-semibold leading-[20px] text-[#FFFFFF] md:text-[16px] lg:text-[18px]">
              Real time data
            </p>
            <p className="text-[9px] font-normal leading-[14px] text-[#B8C9D9] md:text-[14px]">
              accurate & uptodate
            </p>
          </div>
        </div>

        <div className="w-[1px] h-[60px] bg-white/40"></div>

        <div className="flex flex-col justify-between items-center gap-[7px] md:flex-row md:justify-start md:items-center md:gap-[10px]">
          <div>
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              className="md:w-[36px] md:h-[36px] lg:w-[40px] lg:h-[40px] "
            >
              <circle cx="12" cy="12" r="12" fill="#16395D" />
              <image href="desktop.svg" />
            </svg>
          </div>
          <div className="flex flex-col justify-start items-start gap-[2px]">
            <p className="text-[11px] font-semibold leading-[20px] text-[#FFFFFF] md:text-[16px] lg:text-[18px]">
              Real time data
            </p>
            <p className="text-[9px] font-normal leading-[14px] text-[#B8C9D9] md:text-[14px]">
              accurate & uptodate
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
