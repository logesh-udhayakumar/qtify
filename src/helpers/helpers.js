export function truncate(str, maxLength) {
  if (!str) return "";
  return str.length > maxLength ? `${str.slice(0, maxLength)}...` : str;
}

// 51147 ms -> "0:51"
export function formatSeconds(totalSeconds) {
  const secs = Math.max(0, Math.floor(totalSeconds || 0));
  const m = Math.floor(secs / 60);
  const s = secs % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

export const formatDuration = (ms) => formatSeconds(ms / 1000);

// 6345000 ms -> "1 hr 46 min"
export function formatLongDuration(ms) {
  const mins = Math.round((ms || 0) / 60000);
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return h ? `${h} hr ${m} min` : `${m} min`;
}

// The QTify API has no audio files, so each song is mapped to one of the
// free SoundHelix demo tracks. The same song always gets the same track.
export function sampleAudioFor(id = "") {
  let hash = 0;
  for (const ch of id) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  return `https://www.soundhelix.com/examples/mp3/SoundHelix-Song-${(hash % 16) + 1}.mp3`;
}
