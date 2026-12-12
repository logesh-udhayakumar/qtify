import React, { useState } from "react";
import Card from "../Card/Card";
import styles from "./Section.module.css";

function Section({ title, data = [] }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <h3 className={styles.title}>{title}</h3>
        <button
          type="button"
          className={styles.toggle}
          onClick={() => setCollapsed((prev) => !prev)}
        >
          {collapsed ? "Show all" : "Collapse"}
        </button>
      </div>
      <div className={collapsed ? styles.row : styles.grid}>
        {data.map((album) => (
          <Card
            key={album.id}
            image={album.image}
            follows={album.follows}
            title={album.title}
          />
        ))}
      </div>
    </section>
  );
}

export default Section;
