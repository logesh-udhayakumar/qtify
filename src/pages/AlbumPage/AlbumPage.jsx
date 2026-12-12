import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Pagination } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ShuffleIcon from "@mui/icons-material/Shuffle";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import LibraryAddOutlinedIcon from "@mui/icons-material/LibraryAddOutlined";
import LibraryAddCheckIcon from "@mui/icons-material/LibraryAddCheck";
import Button from "../../components/Button/Button";
import { fetchAlbum } from "../../api/api";
import { formatDuration, formatLongDuration } from "../../helpers/helpers";
import styles from "./AlbumPage.module.css";

const SONGS_PER_PAGE = 13;

function Equalizer() {
  return (
    <span className={styles.equalizer} aria-label="Now playing">
      <i />
      <i />
      <i />
    </span>
  );
}

function AlbumPage({ onPlay, currentSongId, isPlaying }) {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [album, setAlbum] = useState(undefined); // undefined = loading, null = not found
  const [page, setPage] = useState(1);
  const [inLibrary, setInLibrary] = useState(false);

  useEffect(() => {
    let active = true;
    window.scrollTo(0, 0);
    setAlbum(undefined);
    setPage(1);
    setInLibrary(false);
    fetchAlbum(slug).then((data) => {
      if (active) setAlbum(data);
    });
    return () => {
      active = false;
    };
  }, [slug]);

  if (album === undefined) return <p className={styles.message}>Loading album...</p>;
  if (!album) return <p className={styles.message}>Album not found.</p>;

  const songs = album.songs || [];
  const totalMs = songs.reduce((sum, s) => sum + (s.durationInMs || 0), 0);
  const pageCount = Math.ceil(songs.length / SONGS_PER_PAGE);
  const firstNumber = (page - 1) * SONGS_PER_PAGE;
  const pageSongs = songs.slice(firstNumber, firstNumber + SONGS_PER_PAGE);

  // the whole album becomes the play queue, starting at the clicked song
  const play = (song) => onPlay(songs, song, album.title);
  const shuffle = () => {
    if (songs.length) play(songs[Math.floor(Math.random() * songs.length)]);
  };

  return (
    <div className={styles.page}>
      <button
        type="button"
        aria-label="Back"
        className={styles.back}
        onClick={() => navigate("/")}
      >
        <ArrowBackIcon fontSize="small" />
      </button>

      <div className={styles.header}>
        <img src={album.image} alt={album.title} className={styles.cover} />
        <div>
          <h1 className={styles.title}>{album.title}</h1>
          <p className={styles.description}>{album.description}</p>
          <p className={styles.meta}>
            {songs.length} songs • {formatLongDuration(totalMs)} • {album.follows} Follows
          </p>
          <div className={styles.actions}>
            <Button className={styles.shuffle} onClick={shuffle}>
              <ShuffleIcon fontSize="small" /> Shuffle
            </Button>
            <Button className={styles.library} onClick={() => setInLibrary((v) => !v)}>
              {inLibrary ? (
                <LibraryAddCheckIcon fontSize="small" />
              ) : (
                <LibraryAddOutlinedIcon fontSize="small" />
              )}
              {inLibrary ? "Added to library" : "Add to library"}
            </Button>
          </div>
        </div>
      </div>

      {pageCount > 1 && (
        <div className={styles.paginationRow}>
          <Pagination
            count={pageCount}
            page={page}
            onChange={(e, value) => setPage(value)}
            size="small"
            sx={{
              "& .MuiPaginationItem-root": {
                color: "var(--color-white)",
                fontFamily: "Poppins, sans-serif",
              },
              "& .MuiPaginationItem-root.Mui-selected": {
                backgroundColor: "var(--color-primary)",
                color: "var(--color-black)",
              },
            }}
          />
        </div>
      )}

      <div className={styles.songList}>
        <div className={`${styles.row} ${styles.headRow}`}>
          <span className={styles.indexCell}>#</span>
          <span>Title</span>
          <span className={styles.artistCell}>Artist</span>
          <span className={styles.durationCell} title="Duration">
            <AccessTimeIcon fontSize="small" />
          </span>
        </div>

        {pageSongs.map((song, i) => {
          const isCurrent = song.id === currentSongId;
          const artists = (song.artists || []).join(", ");
          return (
            <div
              key={song.id}
              role="button"
              tabIndex={0}
              aria-label={`Play ${song.title}`}
              className={`${styles.row} ${styles.songRow} ${isCurrent ? styles.current : ""}`}
              onClick={() => play(song)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  play(song);
                }
              }}
            >
              <span className={styles.indexCell}>
                {isCurrent && isPlaying ? (
                  <Equalizer />
                ) : (
                  <span className={styles.number}>{firstNumber + i + 1}</span>
                )}
                <PlayArrowIcon className={styles.hoverPlay} fontSize="small" />
              </span>
              <div className={styles.titleCell}>
                <img src={song.image} alt="" />
                <div className={styles.titleText}>
                  <span className={styles.songName}>{song.title}</span>
                  <span className={styles.songArtistsSmall}>{artists}</span>
                </div>
              </div>
              <span className={styles.artistCell}>{artists}</span>
              <span className={styles.durationCell}>{formatDuration(song.durationInMs)}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default AlbumPage;
