"use client";

import SerchbarItem from "./reusable_Ui/serchbarItem";

type SerchbarProps = {
  value: string;
  onChange: (value: string) => void;
  onSerch: () => void;
};

export default function Serchbar({
  value,
  onChange,
  onSerch,
}: SerchbarProps) {
  return (
    <SerchbarItem
      placeholder="Search for a city"
      value={value}
      onChange={onChange}
      onSerch={onSerch}
    />
  );
}