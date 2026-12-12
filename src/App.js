import { useEffect, useState } from "react";
import { Route, Routes, useNavigate } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Player from "./components/Player/Player";
import FeedbackModal from "./components/FeedbackModal/FeedbackModal";
import HomePage from "./pages/HomePage/HomePage";
import AlbumPage from "./pages/AlbumPage/AlbumPage";
import {
  fetchGenres,
  fetchNewAlbums,
  fetchSongs,
  fetchTopAlbums,
} from "./api/api";

const toPlayerSong = (song, subtitle) => ({
  ...song,
  subtitle: subtitle ?? (song.artists || []).join(", "),
});

function App() {
  const navigate = useNavigate();
  const [topAlbums, setTopAlbums] = useState([]);
  const [newAlbums, setNewAlbums] = useState([]);
  const [songs, setSongs] = useState([]);
  const [genres, setGenres] = useState([]);
  const [feedbackOpen, setFeedbackOpen] = useState(false);

  // player: the list being played, which song in it, and a counter that
  // tells the player "the user asked to play" each time it goes up
  const [queue, setQueue] = useState([]);
  const [queueIndex, setQueueIndex] = useState(0);
  const [playRequest, setPlayRequest] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    fetchTopAlbums().then(setTopAlbums);
    fetchNewAlbums().then(setNewAlbums);
    fetchSongs().then(setSongs);
    fetchGenres().then(setGenres);
  }, []);

  // until the user picks something, load all songs into the player, paused
  useEffect(() => {
    setQueue((q) => (q.length ? q : songs.map((s) => toPlayerSong(s))));
  }, [songs]);

  const openAlbum = (album) => navigate(`/album/${album.slug}`);

  const playFrom = (list, song, subtitle) => {
    setQueue(list.map((s) => toPlayerSong(s, subtitle)));
    setQueueIndex(Math.max(0, list.findIndex((s) => s.id === song.id)));
    setPlayRequest((n) => n + 1);
  };

  const currentSongId = queue[queueIndex]?.id;

  return (
    <>
      <Navbar
        searchData={[...topAlbums, ...newAlbums]}
        onFeedbackClick={() => setFeedbackOpen(true)}
      />
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              topAlbums={topAlbums}
              newAlbums={newAlbums}
              songs={songs}
              genres={genres}
              onAlbumClick={openAlbum}
              onSongClick={(song, list) => playFrom(list, song)}
            />
          }
        />
        <Route
          path="/album/:slug"
          element={
            <AlbumPage
              onPlay={playFrom}
              currentSongId={currentSongId}
              isPlaying={isPlaying}
            />
          }
        />
      </Routes>
      <Player
        queue={queue}
        index={queueIndex}
        onIndexChange={setQueueIndex}
        playRequest={playRequest}
        onPlayingChange={setIsPlaying}
      />
      <FeedbackModal open={feedbackOpen} onClose={() => setFeedbackOpen(false)} />
    </>
  );
}

export default App;
