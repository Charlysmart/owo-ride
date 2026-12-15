'use client';
import { useEffect, useState } from "react";

export default function GetYear() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(() => new Date().getFullYear());
  });
  return (
    <section className="text-white md:text-[16px] text-[13px]">
          <p>&copy; {year} owo ride. All rights reserved.</p>
    </section>
  )
}