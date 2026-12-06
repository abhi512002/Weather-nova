
"use client";

import { useRef, useState } from "react";

export type AqiForecastDay = {
  day: string;
  date: string;
  aqi: number;
  pm25: number;
};

export type WeatherForecastDay = {
  day: string;
  temp_high: number;
  temp_low: number;
  condition: string;
};

type CommonProps = {
  title?: string;
};

type ForecastProps =
  | (CommonProps & {
      type: "aqi";
      data: AqiForecastDay[];
    })
  | (CommonProps & {
      type: "weather";
      data: WeatherForecastDay[];
    });

function getAqiStatus(aqi: number) {
  if (aqi <= 50) {
    return {
      label: "Good",
      color: "text-green-700",
      badge: "bg-green-100",
      circle: "border-green-400 bg-green-100",
    };
  }

  if (aqi <= 100) {
    return {
      label: "Satisfactory",
      color: "text-lime-700",
      badge: "bg-lime-100",
      circle: "border-lime-400 bg-lime-100",
    };
  }

  if (aqi <= 200) {
    return {
      label: "Moderate",
      color: "text-orange-600",
      badge: "bg-orange-100",
      circle: "border-orange-400 bg-orange-100",
    };
  }

  if (aqi <= 300) {
    return {
      label: "Poor",
      color: "text-red-600",
      badge: "bg-red-100",
      circle: "border-red-400 bg-red-100",
    };
  }

  if (aqi <= 400) {
    return {
      label: "Very Poor",
      color: "text-purple-700",
      badge: "bg-purple-100",
      circle: "border-purple-400 bg-purple-100",
    };
  }

  return {
    label: "Severe",
    color: "text-red-800",
    badge: "bg-red-200",
    circle: "border-red-600 bg-red-100",
  };
}

function getWeatherIcon(condition: string) {
  const value = condition.toLowerCase();

  if (value.includes("thunder")) return "⛈️";
  if (value.includes("rain")) return "🌧️";
  if (value.includes("cloud")) return "🌤️";
  if (value.includes("snow")) return "❄️";

  return "☀️";
}

export default function Forecast(props: ForecastProps) {
  const {
    type,
    data,
    title = type === "aqi"
      ? "7-Day AQI Forecast"
      : "10 Days Forecast",
  } = props;

  const scrollRef = useRef<HTMLDivElement>(null);
  const [scrollPosition, setScrollPosition] = useState(0);

  const handleScroll = () => {
    const element = scrollRef.current;

    if (!element) return;

    const maxScroll =
      element.scrollWidth - element.clientWidth;

    const percentage =
      maxScroll > 0
        ? (element.scrollLeft / maxScroll) * 100
        : 0;

    setScrollPosition(percentage);
  };

  const scroll = (direction: "left" | "right") => {
    scrollRef.current?.scrollBy({
      left: direction === "right" ? 172 : -172,
      behavior: "smooth",
    });
  };

  return (
    <section className="mx-[10px] my-[25px] overflow-hidden rounded-xl border border-[#D8E8F7] bg-[#F8FBFF] p-3 md:mx-auto md:w-[750px] lg:w-[1000px]">
      {/* Common header */}
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2 className="text-base font-semibold text-[#102A43] md:text-lg">
          {title}
        </h2>

        <button
          type="button"
          className="shrink-0 text-xs font-medium text-blue-600 md:text-sm"
          onClick={() => scroll("right")}
        >
          View more →
        </button>
      </div>

      {/* Common scrolling area */}
      <div className="flex min-w-0 items-center gap-2">
        <button
          type="button"
          aria-label="Scroll forecast left"
          onClick={() => scroll("left")}
          className="hidden size-7 shrink-0 items-center justify-center rounded-full border border-blue-300 text-xl text-blue-600 md:flex"
        >
          ‹
        </button>

        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex min-w-0 flex-1 items-stretch gap-2 overflow-x-auto pb-1"
        >
          {type === "aqi" &&
            data.map((item, index) => {
              const status = getAqiStatus(item.aqi);

              return (
                <article
                  key={`${item.day}-${item.date}-${index}`}
                  className="flex h-[173px] w-[140px] shrink-0 flex-col items-center justify-between rounded-xl border border-[#D8E8F7] px-2 py-3 md:w-[145px]"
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
                    className={`flex size-11 items-center justify-center rounded-full border-2 text-base font-bold ${status.circle}`}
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
                </article>
              );
            })}

          {type === "weather" &&
            data.map((item, index) => (
              <article
                key={`${item.day}-${index}`}
                className="flex h-[168px] w-[135px] shrink-0 flex-col items-center justify-center gap-3 rounded-xl border border-[#D8E8F7] bg-[#F3F8FD] md:w-[150px]"
              >
                <p className="text-sm font-semibold text-[#102A43]">
                  {item.day}
                </p>

                <span
                  role="img"
                  aria-label={item.condition}
                  className="text-3xl"
                >
                  {getWeatherIcon(item.condition)}
                </span>

                <p className="text-sm font-semibold text-[#102A43]">
                  {item.temp_high}° /{" "}
                  <span className="text-[#6B8299]">
                    {item.temp_low}°
                  </span>
                </p>

                <p className="text-xs font-medium text-[#49657D]">
                  {item.condition}
                </p>
              </article>
            ))}
        </div>

        <button
          type="button"
          aria-label="Scroll forecast right"
          onClick={() => scroll("right")}
          className="hidden size-7 shrink-0 items-center justify-center rounded-full border border-blue-300 text-xl text-blue-600 md:flex"
        >
          ›
        </button>
      </div>

      {/* Common progress bar */}
      <div className="mt-3 hidden h-1.5 overflow-hidden rounded-full bg-[#D8E8F7] md:block">
        <div
          className="h-full rounded-full bg-[#1683E8] transition-all duration-200"
          style={{ width: `${scrollPosition}%` }}
        />
      </div>
    </section>
  );
}
