"use client";

import { useEffect, useRef } from "react";

interface RevealWrapperProps {
  children: React.ReactNode;
  className?: string;
  delay?: 0 | 1 | 2 | 3 | 4 | 5;
}

const delayClass: Record<number, string> = {
  0: "", 1: "d1", 2: "d2", 3: "d3", 4: "d4", 5: "d5",
};

export default function RevealWrapper({ children, className = "", delay = 0 }: RevealWrapperProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Fallback: si en 800ms no se disparó el observer, muestra igual
    const fallback = setTimeout(() => el.classList.add("visible"), 800);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("visible");
          clearTimeout(fallback);
          observer.unobserve(el);
        }
      },
      { threshold: 0.05, rootMargin: "0px 0px -40px 0px" }
    );

    // Si ya está en viewport al montar (hero elements), muéstralo de inmediato
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight) {
      el.classList.add("visible");
      clearTimeout(fallback);
    } else {
      observer.observe(el);
    }

    return () => {
      clearTimeout(fallback);
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={ref} className={`reveal ${delayClass[delay]} ${className}`}>
      {children}
    </div>
  );
}
