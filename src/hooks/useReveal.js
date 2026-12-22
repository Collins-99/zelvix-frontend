import { useEffect, useRef } from "react";

/**
 * Adds the class "in" to the referenced element once it scrolls into view.
 * Use with the .reveal CSS class for a fade + rise reveal.
 * Reveals once, then unobserves.
 */
export default function useReveal(
  options = { threshold: 0.15, rootMargin: "0px 0px -40px 0px" },
) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      el.classList.add("in");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: options.threshold, rootMargin: options.rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [options.threshold, options.rootMargin]);

  return ref;
}
