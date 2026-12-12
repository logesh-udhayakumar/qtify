import React from "react";
import { Accordion, AccordionDetails, AccordionSummary } from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import styles from "./Faq.module.css";

const accordionSx = {
  backgroundColor: "transparent",
  boxShadow: "none",
  marginBottom: "24px",
  "&:before": { display: "none" },
  "&, &:first-of-type, &:last-of-type": { borderRadius: "10px" },
};

const summarySx = {
  backgroundColor: "var(--color-black)",
  color: "var(--color-white)",
  border: "1px solid var(--color-white)",
  borderRadius: "10px",
  minHeight: "72px",
  padding: "0 20px",
  fontFamily: "Poppins, sans-serif",
  fontSize: "18px",
  "&.Mui-expanded": { borderRadius: "10px 10px 0 0", minHeight: "72px" },
};

const detailsSx = {
  backgroundColor: "var(--color-white)",
  color: "var(--color-black)",
  borderRadius: "0 0 10px 10px",
  padding: "20px",
  fontFamily: "Poppins, sans-serif",
  fontSize: "16px",
};

function Faq({ faqs = [] }) {
  return (
    <section className={styles.faq}>
      <h2 className={styles.heading}>FAQs</h2>
      <div className={styles.list}>
        {faqs.map((faq) => (
          <Accordion key={faq.question} disableGutters sx={accordionSx}>
            <AccordionSummary
              expandIcon={
                <ExpandMoreIcon sx={{ color: "var(--color-primary)", fontSize: 36 }} />
              }
              sx={summarySx}
            >
              {faq.question}
            </AccordionSummary>
            <AccordionDetails sx={detailsSx}>{faq.answer}</AccordionDetails>
          </Accordion>
        ))}
      </div>
    </section>
  );
}

export default Faq;
