import React from 'react';
import { Movie } from '../../types/movie.types';
import { MovieCard } from './MovieCard';

interface MovieGridProps {
  movies: Movie[];
  onSelect?: (movie: Movie) => void;
}

export const MovieGrid: React.FC<MovieGridProps> = ({ movies, onSelect }) => {
  return (
    <div className="grid grid-cols-2 gap-3">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} onSelect={onSelect} />
      ))}
    </div>
  );
};
