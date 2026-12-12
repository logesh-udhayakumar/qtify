import axios from "axios";

export const BACKEND_ENDPOINT = "https://qtify-backend.labs.crio.do";

const fetchAlbums = async (type) => {
  try {
    const res = await axios.get(`${BACKEND_ENDPOINT}/albums/${type}`);
    return res.data;
  } catch (error) {
    console.error(`Failed to fetch ${type} albums`, error);
    return [];
  }
};

export const fetchTopAlbums = () => fetchAlbums("top");
export const fetchNewAlbums = () => fetchAlbums("new");
