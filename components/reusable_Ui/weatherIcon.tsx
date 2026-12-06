import React from 'react'
import { Sun, Cloud, CloudRain, CloudLightning, Snowflake, } from "lucide-react"

type WeatherIconProps = {
  condition: string;
  size?: number;
}

export const WeatherIcon = ({ condition, size }: WeatherIconProps) => {
  const value = condition.toLowerCase();

  if (value.includes("thunder")) {
    return <CloudLightning size={size} color="#8B5CF6" />;
  }

  if (value.includes("rain")) {
    return <CloudRain size={size} color="#1683E8" />;
  }

  if (value.includes("cloud")) {
    return <Cloud size={size} color="#8FC5F5" />;
  }

  if (value.includes("snow")) {
    return <Snowflake size={size} color="#38BDF8" />;
  }

  return <Sun size={size} color="#FFD21F" />;
}

export default WeatherIcon;
