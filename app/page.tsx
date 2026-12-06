import Image from "next/image";
import Hero from "../components/hero";
import Serchbar from "../components/serchbar";
import CurrentWeather from "../components/CurrentWeather";
// import Forecast from "../components/forecast";
import { Footer } from "../components/footer";
import ForcastItem from "@/components/reusable_Ui/forcastItem";




export default function Home() {


const mockWeatherData = [
  {
    day: "Today",
    temp_high: 32,
    temp_low: 24,
    condition: "Sunny",
  },
  {
    day: "Fri",
    temp_high: 34,
    temp_low: 25,
    condition: "Cloudy",
  },
  {
    day: "Sat",
    temp_high: 30,
    temp_low: 23,
    condition: "Rain",
  },
  {
    day: "Sun",
    temp_high: 29,
    temp_low: 22,
    condition: "Thunderstorm",
  },
  {
    day: "Mon",
    temp_high: 31,
    temp_low: 24,
    condition: "Partly Cloudy",
  },
  {
    day: "Tue",
    temp_high: 33,
    temp_low: 25,
    condition: "Sunny",
  },
  {
    day: "Wed",
    temp_high: 28,
    temp_low: 21,
    condition: "Snow",
  },
];

  return (
    <main className="weather_app min-h-screen flex flex-col">
      <section className="p-4 text-center">
        <Hero />
        <Serchbar />
      </section>

      <CurrentWeather />
      <ForcastItem data={mockWeatherData} type={"weather"}/>

       

      <Footer />
    </main>
  );
}
