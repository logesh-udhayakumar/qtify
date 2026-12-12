import React, { useCallback, useEffect, useRef, useState } from "react";
import { Slider } from "@mui/material";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import PauseIcon from "@mui/icons-material/Pause";
import SkipNextIcon from "@mui/icons-material/SkipNext";
import SkipPreviousIcon from "@mui/icons-material/SkipPrevious";
import ShuffleIcon from "@mui/icons-material/Shuffle";
import RepeatIcon from "@mui/icons-material/Repeat";
import RepeatOneIcon from "@mui/icons-material/RepeatOne";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import VolumeUpIcon from "@mui/icons-material/VolumeUp";
import VolumeDownIcon from "@mui/icons-material/VolumeDown";
import VolumeOffIcon from "@mui/icons-material/VolumeOff";
import { formatSeconds, sampleAudioFor } from "../../helpers/helpers";
import styles from "./Player.module.css";

const REPEAT_LABELS = { off: "Enable repeat", all: "Enable repeat one", one: "Disable repeat" };
const NEXT_REPEAT = { off: "all", all: "one", one: "off" };

// Spotify-style slider: grey rail, white track, green with a thumb on hover
const sliderSx = {
  color: "var(--color-white)",
  height: 4,
  padding: "8px 0",
  "& .MuiSlider-rail": { backgroundColor: "#4d4d4d", opacity: 1 },
  "& .MuiSlider-track": { border: "none" },
  "& .MuiSlider-thumb": {
    width: 12,
    height: 12,
    opacity: 0,
    boxShadow: "none",
    "&:hover, &.Mui-focusVisible": { boxShadow: "0 0 0 6px rgba(255,255,255,0.16)" },
  },
  "&:hover": { color: "var(--color-primary)" },
  "&:hover .MuiSlider-thumb, & .MuiSlider-thumb.Mui-focusVisible": {
    opacity: 1,
    color: "var(--color-white)",
  },
};

function IconButton({ label, active = false, dot = false, onClick, children }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={[styles.iconButton, active && styles.active, active && dot && styles.dot]
        .filter(Boolean)
        .join(" ")}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

// queue: songs ({ id, title, image, subtitle }); index: which one is loaded.
// playRequest: goes up each time the user picks a song, which starts playback.
function Player({ queue = [], index = 0, onIndexChange, playRequest = 0, onPlayingChange }) {
  const audioRef = useRef(null);
  const wantPlayRef = useRef(false); // keep playing when the song changes?
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState("off");
  const [volume, setVolume] = useState(0.8);
  const [muted, setMuted] = useState(false);
  const [liked, setLiked] = useState(() => new Set());

  const song = queue[index];
  const songId = song?.id;
  const src = song ? sampleAudioFor(song.id) : undefined;

  const play = useCallback(() => {
    wantPlayRef.current = true;
    audioRef.current?.play().catch(() => setPlaying(false));
  }, []);

  const pause = useCallback(() => {
    wantPlayRef.current = false;
    audioRef.current?.pause();
  }, []);

  const toggle = useCallback(() => {
    if (audioRef.current?.paused) play();
    else pause();
  }, [play, pause]);

  const restart = () => {
    audioRef.current.currentTime = 0;
    setTime(0);
  };

  // new song loaded: start at 0, and keep playing if we were playing
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !songId) return;
    audio.currentTime = 0;
    setTime(0);
    if (wantPlayRef.current) audio.play().catch(() => setPlaying(false));
  }, [songId]);

  useEffect(() => {
    if (playRequest) play();
  }, [playRequest, play]);

  useEffect(() => {
    onPlayingChange?.(playing);
  }, [playing, onPlayingChange]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume;
    audio.muted = muted;
  }, [volume, muted, songId]);

  // Space bar plays/pauses, unless you're typing or on a button
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.code !== "Space") return;
      const t = e.target;
      if (["INPUT", "TEXTAREA", "BUTTON", "SELECT"].includes(t.tagName) || t.isContentEditable) return;
      if (t.getAttribute?.("role") === "button") return;
      e.preventDefault();
      toggle();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [toggle]);

  if (!song) return null;

  // index of the song after this one, or null when the queue is finished
  const getNextIndex = () => {
    if (shuffle && queue.length > 1) {
      let r = index;
      while (r === index) r = Math.floor(Math.random() * queue.length);
      return r;
    }
    if (index + 1 < queue.length) return index + 1;
    return repeat === "all" ? 0 : null;
  };

  const goTo = (i) => {
    if (i === index) {
      restart();
      if (wantPlayRef.current) audioRef.current.play().catch(() => {});
    } else {
      onIndexChange(i);
    }
  };

  const next = () => {
    const n = getNextIndex();
    if (n === null) {
      // end of the queue: back to the first song, stopped
      pause();
      goTo(0);
    } else {
      goTo(n);
    }
  };

  // like Spotify: past 3 seconds, "previous" restarts the song
  const previous = () => {
    if (audioRef.current.currentTime > 3 || index === 0) restart();
    else onIndexChange(index - 1);
  };

  const handleEnded = () => {
    if (repeat === "one") {
      restart();
      audioRef.current.play().catch(() => {});
      return;
    }
    const n = getNextIndex();
    if (n === null) {
      wantPlayRef.current = false;
      setPlaying(false);
    } else {
      goTo(n);
    }
  };

  const seek = (e, value) => {
    audioRef.current.currentTime = value;
    setTime(value);
  };

  const changeVolume = (e, value) => {
    setVolume(value);
    setMuted(value === 0);
  };

  const isLiked = liked.has(song.id);
  const toggleLike = () =>
    setLiked((prev) => {
      const nextSet = new Set(prev);
      if (nextSet.has(song.id)) nextSet.delete(song.id);
      else nextSet.add(song.id);
      return nextSet;
    });

  const shownVolume = muted ? 0 : volume;
  const VolumeIcon = shownVolume === 0 ? VolumeOffIcon : shownVolume < 0.5 ? VolumeDownIcon : VolumeUpIcon;

  return (
    <div className={styles.player}>
      <audio
        ref={audioRef}
        src={src}
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={handleEnded}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
      />

      <div className={styles.info}>
        <img src={song.image} alt="" className={styles.cover} />
        <div className={styles.text}>
          <p className={styles.name} title={song.title}>
            {song.title}
          </p>
          <p className={styles.subtitle} title={song.subtitle}>
            {song.subtitle}
          </p>
        </div>
        <IconButton
          label={isLiked ? "Remove from Liked Songs" : "Save to Liked Songs"}
          active={isLiked}
          onClick={toggleLike}
        >
          {isLiked ? <FavoriteIcon fontSize="small" /> : <FavoriteBorderIcon fontSize="small" />}
        </IconButton>
      </div>

      <div className={styles.center}>
        <div className={styles.buttons}>
          <IconButton
            label={shuffle ? "Disable shuffle" : "Enable shuffle"}
            active={shuffle}
            dot
            onClick={() => setShuffle((s) => !s)}
          >
            <ShuffleIcon fontSize="small" />
          </IconButton>
          <IconButton label="Previous" onClick={previous}>
            <SkipPreviousIcon />
          </IconButton>
          <button
            type="button"
            className={styles.playButton}
            aria-label={playing ? "Pause" : "Play"}
            title={playing ? "Pause" : "Play"}
            onClick={toggle}
          >
            {playing ? <PauseIcon /> : <PlayArrowIcon />}
          </button>
          <IconButton label="Next" onClick={next}>
            <SkipNextIcon />
          </IconButton>
          <IconButton
            label={REPEAT_LABELS[repeat]}
            active={repeat !== "off"}
            dot
            onClick={() => setRepeat((r) => NEXT_REPEAT[r])}
          >
            {repeat === "one" ? <RepeatOneIcon fontSize="small" /> : <RepeatIcon fontSize="small" />}
          </IconButton>
        </div>
        <div className={styles.progress}>
          <span className={styles.time}>{formatSeconds(time)}</span>
          <Slider
            aria-label="Song progress"
            value={Math.min(time, duration || 0)}
            max={duration || 0}
            step={0.1}
            onChange={seek}
            sx={sliderSx}
          />
          <span className={styles.time}>{formatSeconds(duration)}</span>
        </div>
      </div>

      <div className={styles.right}>
        <span className={styles.queuePosition} title="Position in queue">
          {index + 1} / {queue.length}
        </span>
        <IconButton label={muted ? "Unmute" : "Mute"} onClick={() => setMuted((m) => !m)}>
          <VolumeIcon fontSize="small" />
        </IconButton>
        <Slider
          aria-label="Volume"
          min={0}
          max={1}
          step={0.01}
          value={shownVolume}
          onChange={changeVolume}
          sx={{ ...sliderSx, width: 100 }}
        />
      </div>
    </div>
  );
}

export default Player;
