const TMDB_BASE = 'https://api.themoviedb.org/3';

export const tmdbService = {
  async getTrending(apiKey?: string) {
    if (!apiKey) return [];
    const res = await fetch(`${TMDB_BASE}/trending/movie/week?api_key=${apiKey}`);
    if (!res.ok) return [];
    const data = await res.json();
    return data.results ?? [];
  },
};
