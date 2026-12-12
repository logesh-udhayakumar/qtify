import React from "react";
import { ReactComponent as LeftArrow } from "../../../assets/left-nav.svg";
import useSwiperEdges from "../useSwiperEdges";
import styles from "./CarouselLeftNavigation.module.css";

function CarouselLeftNavigation() {
  const { swiper, isBeginning } = useSwiperEdges();

  if (isBeginning) return null;

  return (
    <button
      type="button"
      aria-label="Previous"
      className={styles.leftNavigation}
      onClick={() => swiper.slidePrev()}
    >
      <LeftArrow />
    </button>
  );
}

export default CarouselLeftNavigation;
