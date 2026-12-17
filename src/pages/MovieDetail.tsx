import React from 'react';
import { MobileLayout } from '../components/layout/MobileLayout';
import { MovieDetail as MovieDetailView } from '../components/movie/MovieDetail';

export const MovieDetail: React.FC = () => {
  const sampleMovie = {
    id: '1',
    title: 'Movie Title',
    overview: 'Detailed movie synopsis and metadata.',
    releaseYear: 2026,
  };

  return (
    <MobileLayout title="Movie Details">
      <MovieDetailView movie={sampleMovie} />
    </MobileLayout>
  );
};
export default MovieDetail;
