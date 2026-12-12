import React, { useEffect, useState } from "react";
import Hero from "../../components/Hero/Hero";
import Section from "../../components/Section/Section";
import Faq from "../../components/Faq/Faq";
import { fetchFaqs } from "../../api/api";

function HomePage({ topAlbums, newAlbums, songs, genres, onAlbumClick, onSongClick }) {
  const [faqs, setFaqs] = useState([]);

  useEffect(() => {
    fetchFaqs().then(setFaqs);
  }, []);

  return (
    <>
      <Hero />
      <Section title="Top Albums" data={topAlbums} type="album" onItemClick={onAlbumClick} />
      <Section title="New Albums" data={newAlbums} type="album" onItemClick={onAlbumClick} />
      <Section
        title="Songs"
        data={songs}
        type="song"
        filters={genres}
        onItemClick={onSongClick}
      />
      <Faq faqs={faqs} />
    </>
  );
}

export default HomePage;
