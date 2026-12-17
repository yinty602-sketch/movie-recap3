import React from 'react';
import { Movie } from '../../types/movie.types';
import { Card } from '../common/Card';

interface MovieCardProps {
  movie: Movie;
  onSelect?: (movie: Movie) => void;
}

export const MovieCard: React.FC<MovieCardProps> = ({ movie, onSelect }) => {
  return (
    <Card onClick={() => onSelect?.(movie)} className="p-2 flex flex-col gap-2">
      <div className="aspect-[2/3] w-full rounded-lg bg-slate-800 overflow-hidden">
        {movie.posterUrl ? (
          <img src={movie.posterUrl} alt={movie.title} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-xs text-slate-500">No Poster</div>
        )}
      </div>
      <div className="px-1">
        <p className="text-sm font-semibold text-white truncate">{movie.title}</p>
        <p className="text-xs text-slate-400">{movie.releaseYear ?? '—'}</p>
      </div>
    </Card>
  );
};
