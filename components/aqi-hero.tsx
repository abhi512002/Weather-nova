"use client";
import React from 'react'
import HeroItem from "./reusable_Ui/heroItem"

export const AqiHero = () => {
  return (
    <HeroItem
      title = "Live air qyality index & forcast"
      highlight = "Check Air Quality"
      subhighlight='Everywere'
      description = "Explore live air quality data, track pollution trends, and plan a healthier day."
    />
    
  )
}
