import React, { useState } from "react";
import { Tab, Tabs } from "@mui/material";
import Card from "../Card/Card";
import Carousel from "../Carousel/Carousel";
import styles from "./Section.module.css";

const tabSx = {
  color: "var(--color-white)",
  fontFamily: "Poppins, sans-serif",
  fontWeight: 600,
  fontSize: "16px",
  textTransform: "none",
  minWidth: 0,
  minHeight: 0,
  padding: "8px 20px",
  "&.Mui-selected": { color: "var(--color-white)" },
};

// type "album": carousel with a Show All / Collapse toggle.
// type "song": always a carousel, no toggle, cards show Likes.
// filters (optional): [{ key, label }] adds tabs that filter data by genre.
// onItemClick (optional): called with the clicked album/song and the list
// currently on screen (used as the play queue for songs).
function Section({ title, data = [], type = "album", filters, onItemClick }) {
  const isSong = type === "song";
  const [showCarousel, setShowCarousel] = useState(true);
  const [selectedFilter, setSelectedFilter] = useState("all");

  const visibleData =
    filters && selectedFilter !== "all"
      ? data.filter((item) => item.genre?.key === selectedFilter)
      : data;

  const renderCard = (item) => (
    <Card
      data={item}
      type={type}
      onClick={onItemClick ? () => onItemClick(item, visibleData) : undefined}
    />
  );

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <h3 className={styles.title}>{title}</h3>
        {!isSong && (
          <button
            type="button"
            className={styles.toggle}
            onClick={() => setShowCarousel((prev) => !prev)}
          >
            {showCarousel ? "Show All" : "Collapse"}
          </button>
        )}
      </div>

      {filters && (
        <Tabs
          value={selectedFilter}
          onChange={(e, value) => setSelectedFilter(value)}
          sx={{
            minHeight: 0,
            marginBottom: "24px",
            "& .MuiTabs-indicator": {
              backgroundColor: "var(--color-primary)",
              height: "4px",
              borderRadius: "4px",
            },
          }}
        >
          <Tab value="all" label="All" sx={tabSx} />
          {filters.map((genre) => (
            <Tab key={genre.key} value={genre.key} label={genre.label} sx={tabSx} />
          ))}
        </Tabs>
      )}

      {isSong || showCarousel ? (
        <Carousel
          key={selectedFilter}
          data={visibleData}
          renderComponent={renderCard}
        />
      ) : (
        <div className={styles.grid}>
          {visibleData.map((item) => (
            <div key={item.id}>{renderCard(item)}</div>
          ))}
        </div>
      )}
    </section>
  );
}

export default Section;
