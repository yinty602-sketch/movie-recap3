import React from 'react';
import { Movie } from '../../types/movie.types';

interface MovieDetailProps {
  movie: Movie;
}

export const MovieDetail: React.FC<MovieDetailProps> = ({ movie }) => {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-white">{movie.title}</h2>
      <p className="text-xs text-slate-400">Release Year: {movie.releaseYear ?? 'N/A'}</p>
      <p className="text-sm text-slate-200 leading-relaxed">{movie.overview}</p>
    </div>
  );
};
