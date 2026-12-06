import Image from "next/image";
import { AqiHero } from "@/components/aqi-hero";
import Serchbar from "../../components/serchbar";
import { Footer } from "../../components/footer";
import ForcastItem from "@/components/reusable_Ui/forcastItem";
import { AqiCard } from "@/components/aqiCard";
import { Aqipollution } from "@/components/aqipollution";

export default function Home() {
  const mockAqiData = [
    {
      day: "Today",
      date: "Oct 15",
      aqi: 42,
      pm25: 12,
    },
    {
      day: "Friday",
      date: "Oct 16",
      aqi: 78,
      pm25: 24,
    },
    {
      day: "Saturday",
      date: "Oct 17",
      aqi: 125,
      pm25: 48,
    },
    {
      day: "Sunday",
      date: "Oct 18",
      aqi: 185,
      pm25: 72,
    },
    {
      day: "Monday",
      date: "Oct 19",
      aqi: 245,
      pm25: 95,
    },
    {
      day: "Tuesday",
      date: "Oct 20",
      aqi: 325,
      pm25: 130,
    },
    {
      day: "Wednesday",
      date: "Oct 21",
      aqi: 425,
      pm25: 180,
    },
  ];

  return (
    <main className="aqi-page min-h-screen flex flex-col">
      <section className="aqi-hero w-full">
        <div className="mx-auto flex w-full max-w-[1020px] flex-col justify-between md:gap-6 px-4 py-4 text-center md:flex-row md:items-center md:text-left">
          <AqiHero />
          <Serchbar />
        </div>
      </section>

      <section className="mx-auto flex w-full max-w-[1000px] flex-col gap-3 rounded-xl bg-transparent mt-3 px-3 md:flex-row md:items-stretch md:gap-3 lg:px-[0px]">
        <AqiCard />
        <Aqipollution />
      </section>

      <ForcastItem data={mockAqiData} type={"aqi"} />
      <Footer />
    </main>
  );
}
