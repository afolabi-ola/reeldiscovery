import { useEffect, useState } from 'react';
import {
  fetchTrendingMoviesService,
  getImageUrl,
} from '../../services/tmdbServices';
import MovieCard from './MovieCard';

function AllTrendingMovies() {
  const [trendingMovies, setTrendingMovies] = useState([]);

  useEffect(() => {
    const fetchTrendingMovies = async () => {
      const trendingMovies = await fetchTrendingMoviesService();

      setTrendingMovies(trendingMovies);
    };

    fetchTrendingMovies();
  }, []);

  return (
    <div>
      <h1 className='text-2xl font-bold mb-4'>Trending Movies</h1>

      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'>
        {trendingMovies.map((movie) => {
          const { id, title, name, poster_path, vote_average, media_type } =
            movie;

          const image = getImageUrl(poster_path);

          return (
            <MovieCard
              key={id}
              image={image}
              title={title || name}
              mediaType={media_type}
              rating={vote_average}
              id={id}
            />
          );
        })}
      </div>
    </div>
  );
}

export default AllTrendingMovies;
