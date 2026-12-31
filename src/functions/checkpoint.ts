import { useEffect, useRef, useState } from "react";

export function useCheckpoint<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [hasEntry, setHasEntry] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setHasEntry(true);
        observer.disconnect();
      }
    });
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);

  return [ref, hasEntry] as const;
}
