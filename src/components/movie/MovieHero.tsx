import React from 'react';
import { Movie } from '../../types/movie.types';
import { Button } from '../common/Button';

interface MovieHeroProps {
  movie: Movie;
  onCreateRecap?: (movie: Movie) => void;
}

export const MovieHero: React.FC<MovieHeroProps> = ({ movie, onCreateRecap }) => {
  return (
    <section className="relative rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 p-5 flex flex-col justify-end min-h-[200px]">
      <span className="text-xs uppercase tracking-wider text-indigo-400 font-semibold mb-1">Featured Movie</span>
      <h2 className="text-2xl font-bold text-white mb-2">{movie.title}</h2>
      <p className="text-sm text-slate-300 line-clamp-2 mb-4">{movie.overview}</p>
      <div className="flex gap-2">
        <Button size="sm" onClick={() => onCreateRecap?.(movie)}>
          Create Recap
        </Button>
      </div>
    </section>
  );
};
