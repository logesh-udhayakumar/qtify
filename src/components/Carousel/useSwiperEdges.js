import { useEffect, useState } from "react";
import { useSwiper } from "swiper/react";

// Tracks whether the carousel is at its first or last position,
// so the nav buttons can hide themselves at the edges.
export default function useSwiperEdges() {
  const swiper = useSwiper();
  const [edges, setEdges] = useState({ isBeginning: true, isEnd: false });

  useEffect(() => {
    if (!swiper) return undefined;
    const update = () =>
      setEdges({ isBeginning: swiper.isBeginning, isEnd: swiper.isEnd });
    const events = ["slideChange", "reachBeginning", "reachEnd", "fromEdge", "resize", "update"];
    update();
    events.forEach((e) => swiper.on(e, update));
    return () => events.forEach((e) => swiper.off(e, update));
  }, [swiper]);

  return { swiper, ...edges };
}
