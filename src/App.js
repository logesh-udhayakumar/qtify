import { useEffect, useState } from "react";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Section from "./components/Section/Section";
import { fetchTopAlbums } from "./api/api";

function App() {
  const [topAlbums, setTopAlbums] = useState([]);

  useEffect(() => {
    fetchTopAlbums().then(setTopAlbums);
  }, []);

  return (
    <>
      <Navbar searchData={topAlbums} />
      <Hero />
      <Section title="Top Albums" data={topAlbums} />
    </>
  );
}

export default App;
