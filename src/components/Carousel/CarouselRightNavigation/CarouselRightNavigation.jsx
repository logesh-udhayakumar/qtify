import React from "react";
import { ReactComponent as RightArrow } from "../../../assets/right-nav.svg";
import useSwiperEdges from "../useSwiperEdges";
import styles from "./CarouselRightNavigation.module.css";

function CarouselRightNavigation() {
  const { swiper, isEnd } = useSwiperEdges();

  if (isEnd) return null;

  return (
    <button
      type="button"
      aria-label="Next"
      className={styles.rightNavigation}
      onClick={() => swiper.slideNext()}
    >
      <RightArrow />
    </button>
  );
}

export default CarouselRightNavigation;
