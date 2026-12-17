import React from 'react';
import { Movie } from '../../types/movie.types';
import { MovieCard } from './MovieCard';

interface MovieListProps {
  movies: Movie[];
  onSelect?: (movie: Movie) => void;
}

export const MovieList: React.FC<MovieListProps> = ({ movies, onSelect }) => {
  return (
    <div className="flex gap-3 overflow-x-auto pb-2">
      {movies.map((movie) => (
        <div key={movie.id} className="w-36 shrink-0">
          <MovieCard movie={movie} onSelect={onSelect} />
        </div>
      ))}
    </div>
  );
};
