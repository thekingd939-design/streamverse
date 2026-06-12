const BASE_URL = "https://api.jikan.moe/v4";

export async function getTopAnime(limit = 24) {
  const res = await fetch(`${BASE_URL}/top/anime?limit=${limit}`);
  const data = await res.json();
  return data.data || [];
}

export async function searchAnime(query) {
  const res = await fetch(
    `${BASE_URL}/anime?q=${encodeURIComponent(query)}&limit=24&sfw=true`
  );
  const data = await res.json();
  return data.data || [];
}

export async function getAnimeByGenre(genreId) {
  const res = await fetch(
    `${BASE_URL}/anime?genres=${genreId}&limit=24&order_by=score&sort=desc`
  );
  const data = await res.json();
  return data.data || [];
}

export async function getAnimeById(id) {
  const res = await fetch(`${BASE_URL}/anime/${id}/full`);
  const data = await res.json();
  return data.data;
}

export async function getAnimeRecommendations(id) {
  const res = await fetch(`${BASE_URL}/anime/${id}/recommendations`);
  const data = await res.json();
  return data.data?.slice(0, 6) || [];
}

export async function getAnimeCharacters(id) {
  const res = await fetch(`${BASE_URL}/anime/${id}/characters`);
  const data = await res.json();
  return data.data?.slice(0, 8) || [];
}

export function getImage(anime) {
  return (
    anime?.images?.jpg?.large_image_url ||
    anime?.images?.jpg?.image_url ||
    ""
  );
}

export function getGenre(anime) {
  return anime?.genres?.[0]?.name || "Anime";
}