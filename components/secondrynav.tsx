"use client";
import React from "react";
import NavItem from "./reusable_Ui/navItem";

export const Secondrynav = () => {
  return (
    <nav className="sticky top-0 z-50 w-full bg-[#FFFFFFEB] px-2">
      <div className="mx-auto flex h-[50px] w-full items-center justify-around gap-1 md:justify-center md:gap-16 lg:gap-24">
        <NavItem href="/">Weather</NavItem>

        <NavItem href="/air-quality">Air Quality</NavItem>

        <NavItem href="/favorites">Favorites</NavItem>

        <NavItem href="/recent">Recent Searches</NavItem>
      </div>
    </nav>
  );
};
export default Secondrynav;
