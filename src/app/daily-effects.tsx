"use client";

import { useEffect, useState, type ReactNode } from "react";
import { localDateKey, parseLocalDateKey } from "@/lib/local-date";

export function LocalDate() {
  const [date, setDate] = useState<Date | null>(null);

  useEffect(() => {
    setDate(new Date());
  }, []);

  return (
    <input
      className="date-control"
      aria-label="选择日期"
      type="date"
      value={date ? localDateKey(date) : "2026-12-10"}
      onChange={(event) => {
        const value = event.currentTarget.value;

        if (value) setDate(parseLocalDateKey(value));
      }}
    />
  );
}

export function DailyEffects({ children }: { children: ReactNode }) {
  useEffect(() => {
    document.documentElement.classList.add("js");

    const revealElements = document.querySelectorAll<HTMLElement>(".reveal");
    const showAll = () => revealElements.forEach((element) => element.classList.add("visible"));

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      showAll();
      return () => document.documentElement.classList.remove("js");
    }

    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealElements.forEach((element, index) => {
      element.style.transitionDelay = `${Math.min(index * 65, 260)}ms`;
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("js");
    };
  }, []);

  return <>{children}</>;
}
