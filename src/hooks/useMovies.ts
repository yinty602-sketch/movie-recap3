import { useMovieStore } from '../store/movie.store';

export const useMovies = () => {
  const movies = useMovieStore((s) => s.movies);
  const setMovies = useMovieStore((s) => s.setMovies);
  return { movies, setMovies };
};
