import React, { useState } from "react";
import { Modal } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import Button from "../Button/Button";
import styles from "./FeedbackModal.module.css";

function FeedbackModal({ open, onClose }) {
  const [submitted, setSubmitted] = useState(false);

  const handleClose = () => {
    setSubmitted(false);
    onClose();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // No feedback API exists yet, so the form only confirms on screen.
    e.currentTarget.reset();
    setSubmitted(true);
  };

  return (
    <Modal
      open={open}
      onClose={handleClose}
      aria-labelledby="feedback-title"
      slotProps={{ backdrop: { sx: { backgroundColor: "rgba(0, 0, 0, 0.85)" } } }}
    >
      <div className={styles.modal} tabIndex={-1}>
        <div className={styles.header}>
          <h2 id="feedback-title" className={styles.title}>
            Feedback
          </h2>
          <button
            type="button"
            aria-label="Close"
            className={styles.close}
            onClick={handleClose}
          >
            <CloseIcon fontSize="small" />
          </button>
        </div>

        {submitted ? (
          <div className={styles.thanks}>
            <p>Thanks! Your feedback has been submitted.</p>
            <Button className={styles.submit} onClick={handleClose}>
              Close
            </Button>
          </div>
        ) : (
          <form className={styles.form} onSubmit={handleSubmit}>
            <input name="fullName" placeholder="Full name" required />
            <input name="email" type="email" placeholder="Email ID" required />
            <input name="subject" placeholder="Subject" required />
            <textarea name="description" placeholder="Description" rows={5} required />
            <Button type="submit" className={styles.submit}>
              Submit Feedback
            </Button>
          </form>
        )}
      </div>
    </Modal>
  );
}

export default FeedbackModal;
