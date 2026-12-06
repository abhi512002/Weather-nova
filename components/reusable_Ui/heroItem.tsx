"use client";
import React from 'react'

type HeroItemProps = {
    title: string;
    highlight: string;
    subhighlight: string;
    description: string;
    
}



export default function HeroItem({title ,highlight, description, subhighlight}: HeroItemProps){
  return (
    <div className='leading-[30px]'>
        <p className='text-[#ffffff] text-sm'>{title}</p>
        <h1 className='text-[25px] font-bold text-[#ffffff] leading-[35px] md:text-[35px] lg:text-[45px] lg:leading-none'>{highlight} <span className='text-[#38bdf8]'>{subhighlight}</span></h1>
        <p className='text-xs md:text-sm lg:text-base'>{description}</p>
     
    </div>
  )
}
