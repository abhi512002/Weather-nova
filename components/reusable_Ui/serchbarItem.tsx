"use client";
import React from 'react'

type SerchbarItemProps = {
    value: string;
    onChange: (value: string) => void;
    onSerch: ()=>void;
    placeholder?: string;
}

export default function SerchbarItem({ value, onChange, onSerch, placeholder }: SerchbarItemProps) {
  return (
    <div className="flex flex-row justify-between bg-white rounded-[21px] items-center mt-[13px] p-2 mx-auto h-[45px] max-w-[650px] lg:w-[757px]">
      <>
        <div className="text-[#94A388]">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle
              cx="11"
              cy="11"
              r="7"
              stroke="currentColor"
              strokeWidth="2"
            />

            <path
              d="M16.5 16.5L21 21"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <input
          type="text"
          name="search"
          value={value}
          onChange={(Event) => onChange(Event.target.value)}
          className="border border-[#ffffff] text-[#94A388] rounded-md outline-none px-[10px] py-[5px] w-full"
          placeholder={placeholder}
        />

        <button 
           onClick={onSerch}
           className="bg-[#38bdf8] text-[#ffffff] px-[20px] py-[6px] rounded-[21px]"
        >
          Search
        </button>
      </>
    </div>
  )
}
