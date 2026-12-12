import React, { useState } from "react";
import Card from "../Card/Card";
import Carousel from "../Carousel/Carousel";
import styles from "./Section.module.css";

function Section({ title, data = [] }) {
  // Starts as a carousel with "Show All"; clicking it opens the full grid.
  const [showCarousel, setShowCarousel] = useState(true);

  const renderCard = (album) => (
    <Card image={album.image} follows={album.follows} title={album.title} />
  );

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <h3 className={styles.title}>{title}</h3>
        <button
          type="button"
          className={styles.toggle}
          onClick={() => setShowCarousel((prev) => !prev)}
        >
          {showCarousel ? "Show All" : "Collapse"}
        </button>
      </div>
      {showCarousel ? (
        <Carousel data={data} renderComponent={renderCard} />
      ) : (
        <div className={styles.grid}>
          {data.map((album) => (
            <div key={album.id}>{renderCard(album)}</div>
          ))}
        </div>
      )}
    </section>
  );
}

export default Section;
