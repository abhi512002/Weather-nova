"use client";
import { SunInfo } from "./SunInfo";

const CurrentWeather = () => {
  return (
    <section className=" relative border-[#FFFFFF40] rounded-xl mx-[10px] h-[250px] md:mx-auto md:h-[250px] md:w-[750px] lg:h-[260px] lg:w-[1000px] bg-transparent md:bg-[url('/currentweatherImg.png')] bg-cover bg-center">
      <div className="flex flex-col items-center p-[11px] absolute inset-0 rounded-xl bg-[#0878C9]/85 md:flex-row md:bg-transparent md:bg-gradient-to-r md:from-[#0878C9] md:via-[#0878C9]/80 md:to-transparent lg:p-[15px]">
        <div className="flex flex-row items-center gap-[50px] md:gap-[70px] md:p-[21px] lg:p-[17px] lg:gap-[85px] lg:px-[15px] lg:py-[19px]">
          <div className="flex flex-col justify-start items-center gap-[20px]">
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
              <div className="flex flex-row justify-start items-center gap-[10px]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="70"
                  height="70"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#FFD21F"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-[60px] h-[60px] md:w-[80px] md:h-[80px] lg:w-[100px] lg:h-[100px]"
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
                <div className="text-[32px] font-bold text-[#ffffff] md:text-[48px] lg:text-[60px] font-bold text-white leading-none">
                  <h1>32°C</h1>
                </div>
              </div>

              <div className="ml-[72px] md:ml-[95px] lg:ml-[113px]">
                <p className="text-[14px] md:text-[16px] lg:text-[18px] font-semibold text-white">
                  Sunny
                </p>
                <p className="mt-[9px] text-[12px] md:text-[16] text-[#DCEEFF] whitespace-nowrap">
                  feels like 34°C
                </p>
              </div>
            </div>
          </div>

          <div className="w-[1px] h-[175px] bg-white/40"></div>

          <div className="flex flex-col item-center mt-[23px] lg:mt-[0px]">
            <div>
              <div className="flex flex-row justify-start items-center gap-[10px]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#BFE4FF"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 2.5s-6 6.2-6 11a6 6 0 0 0 12 0c0-4.8-6-11-6-11z" />
                </svg>
                <p className="text-[10px] text-[#DCEEFF] md:text-[14px]">
                  Humidity
                </p>
              </div>
              <p className="text-[12px] font-semibold text-white pl-[34px] md:text-[16px] whitespace-nowrap">
                60%
              </p>
            </div>
            <div>
              <div className="flex flex-row justify-start items-center gap-[10px]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#BFE4FF"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 8h10a3 3 0 1 0-3-3" />
                  <path d="M3 12h14a3 3 0 1 1-3 3" />
                  <path d="M3 16h7" />
                </svg>
                <p className="text-[10px] text-[#DCEEFF] md:text-[14px]">
                  Wind
                </p>
              </div>
              <p className="text-[12px] font-semibold text-white pl-[34px] md:text-[16px] whitespace-nowrap">
                12 km/h
              </p>
            </div>
            <div>
              <div className="flex flex-row justify-start items-center gap-[10px]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#BFE4FF"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2" />
                </svg>
                <p className="text-[10px] text-[#DCEEFF] md:text-[14px]">
                  Pressure
                </p>
              </div>
              <p className="text-[12px] font-semibold text-white pl-[34px] md:text-[16px] whitespace-nowrap">
                1013 hPa
              </p>
            </div>
          </div>
        </div>

        {/* <div className="w-[1px] h-[160px] bg-white/40"></div> */}

        <div className="border border-[#FFFFFF40] rounded-xl bg-[#FFFFFF45] w-[100%] h-[45px] mt-[10px] md:mt-[0px] md:absolute md:top-[13px] md:right-[20px] md:mr-[9px] md:h-[45px] md:w-[35%] lg:mr-[20px]">
          <SunInfo/>
        </div>
      </div>
    </section>
  );
};
export default CurrentWeather;
