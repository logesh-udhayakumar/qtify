import React from "react";
import { Chip } from "@mui/material";
import styles from "./Card.module.css";

// type "album" shows "<n> Follows", type "song" shows "<n> Likes".
function Card({ data, type = "album", onClick }) {
  const { image, title, follows, likes } = data;
  const chipLabel = type === "song" ? `${likes} Likes` : `${follows} Follows`;
  const clickProps = onClick
    ? {
        role: "button",
        tabIndex: 0,
        onClick,
        onKeyDown: (e) => {
          if (e.key === "Enter") onClick();
        },
      }
    : {};

  return (
    <div
      className={`${styles.wrapper} ${onClick ? styles.clickable : ""}`}
      {...clickProps}
    >
      <div className={styles.card}>
        <img src={image} alt={title} className={styles.image} />
        <div className={styles.banner}>
          <Chip
            label={chipLabel}
            size="small"
            sx={{
              backgroundColor: "var(--color-black)",
              color: "var(--color-white)",
              fontFamily: "Poppins, sans-serif",
              fontSize: "10px",
              height: "23px",
              borderRadius: "10px",
              "& .MuiChip-label": { padding: "4px 8px" },
            }}
          />
        </div>
      </div>
      <p className={styles.title}>{title}</p>
    </div>
  );
}

export default Card;
