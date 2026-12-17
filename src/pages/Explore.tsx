import React from 'react';
import { MobileLayout } from '../components/layout/MobileLayout';
import { MovieGrid } from '../components/movie/MovieGrid';
import { useMovies } from '../hooks/useMovies';

export const Explore: React.FC = () => {
  const { movies } = useMovies();

  return (
    <MobileLayout title="Explore">
      <div className="space-y-4">
        <p className="text-sm text-slate-400">Browse movies to create a recap.</p>
        <MovieGrid movies={movies} />
      </div>
    </MobileLayout>
  );
};
export default Explore;
