const OPTIONS = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
  },
};

const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

const TRENDING_API_URL =
  'https://api.themoviedb.org/3/trending/all/day?language=en-US';

const DISCOVER_API_URL =
  'https://api.themoviedb.org/3/discover/movie?include_adult=false&include_video=false&language=en-US&page=1&sort_by=popularity.desc';

export const getImageUrl = (path, size = 'w500') =>
  `${IMAGE_BASE_URL}/${size}${path}`;

export const fetchSliderMoviesService = async () => {
  try {
    const res = await fetch(DISCOVER_API_URL, OPTIONS);

    if (!res.ok) {
      const errorData = await res.json();
      throw new Error(
        `HTTP error! status: ${res.status}, message:${errorData.status_message}`,
      );
    }

    const data = await res.json();

    return data.results.slice(0, 3);
  } catch (error) {
    console.log(error);
  }
};

export const fetchTrendingMoviesService = async () => {
  try {
    const response = await fetch(TRENDING_API_URL, OPTIONS);

    if (!response.ok) {
      const errorData = await response.json();
      console.error('Error fetching trending movies:', errorData);
      throw new Error(
        `HTTP error! status: ${response.status}, message: ${errorData.status_message}`,
      );
    }

    const data = await response.json();

    return data.results;
  } catch (error) {
    console.error('Error fetching trending movies:', error);
  }
};
