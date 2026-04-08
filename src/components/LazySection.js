"use client";

import { useEffect, useRef, useState } from "react";

/**
 * LazySection
 *
 * Performance Optimization: Intersection Observer for lazy rendering
 * - Uses IntersectionObserver to detect when a section enters the viewport
 * - Only animates content when it becomes visible (reduces initial paint work)
 * - Configurable threshold and rootMargin
 */
export default function LazySection({
  children,
  className = "",
  animation = "animate-fade-up",
  threshold = 0.1,
  rootMargin = "0px 0px -50px 0px",
  id,
}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold, rootMargin }
    );

    const current = ref.current;
    if (current) observer.observe(current);

    return () => {
      if (current) observer.unobserve(current);
    };
  }, [threshold, rootMargin]);

  return (
    <div
      ref={ref}
      id={id}
      className={`${className} ${
        isVisible ? animation : "opacity-0 translate-y-8"
      } transition-all duration-700`}
    >
      {children}
    </div>
  );
}
