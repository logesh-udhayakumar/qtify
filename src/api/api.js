import axios from "axios";

export const BACKEND_ENDPOINT = "https://qtify-backend.labs.crio.do";

const get = async (path, fallback = []) => {
  try {
    const res = await axios.get(`${BACKEND_ENDPOINT}${path}`);
    return res.data;
  } catch (error) {
    console.error(`Failed to fetch ${path}`, error);
    return fallback;
  }
};

export const fetchTopAlbums = () => get("/albums/top");
export const fetchNewAlbums = () => get("/albums/new");
export const fetchSongs = () => get("/songs");
export const fetchAlbum = (slug) => get(`/album/${slug}`, null);
// these two endpoints wrap their list as { data: [...] }
export const fetchGenres = async () => (await get("/genres", {})).data || [];
export const fetchFaqs = async () => (await get("/faq", {})).data || [];
