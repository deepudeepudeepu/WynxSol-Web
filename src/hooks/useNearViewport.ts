import { useEffect, useState, type RefObject } from "react";

export function useNearViewport(
  ref: RefObject<Element | null>,
  rootMargin = "500px 0px"
): boolean {
  const [isNear, setIsNear] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return !("IntersectionObserver" in window);
  });

  useEffect(() => {
    if (isNear) return;
    const target = ref.current;
    if (!target || typeof IntersectionObserver === "undefined") {
      setIsNear(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsNear(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [isNear, ref, rootMargin]);

  return isNear;
}
