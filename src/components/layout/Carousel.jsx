import Button from '../ui/Button';
import { RxCaretLeft, RxCaretRight } from 'react-icons/rx';
import { useEffect, useState } from 'react';
import {
  fetchSliderMoviesService,
  getImageUrl,
} from '../../services/tmdbServices';
import RatingBadge from '../ui/RatingBadge';
import { useNavigate } from 'react-router';

function Carousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [sliderMovies, setSliderMovies] = useState([]);
  const navigate = useNavigate();


  const handleNextSlide = () => {
    setCurrentSlide((prev) =>
      prev === sliderMovies.length - 1 ? 0 : prev + 1,
    );
  };

  const handlePrevSlide = () => {
    setCurrentSlide((prev) =>
      prev === 0 ? sliderMovies.length - 1 : prev - 1,
    );
  };

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentSlide((prev) =>
        prev === sliderMovies.length - 1 ? 0 : prev + 1,
      );
    }, 3000);

    return () => clearInterval(intervalId);
  }, [sliderMovies.length, currentSlide]);

  useEffect(() => {
    const fetchSliderData = async () => {
      const sliderData = await fetchSliderMoviesService();
      setSliderMovies(sliderData);
    };

    fetchSliderData();
  }, []);

  const handleViewDetails = (id) => {
    navigate(`/movie-details/${id}`);
  };

  return (
    <div className='border border-indigo-500 dark:border-slate-900 w-full h-[62vh] md:h-[70vh] rounded-2xl flex  text-slate-100 relative overflow-hidden'>
      {sliderMovies.map((slide) => {
        const { title, overview, backdrop_path, vote_average, vote_count, id } =
          slide;

        const image = getImageUrl(backdrop_path, 'w1280');

        return (
          <div
            key={id}
            className={`w-full h-full bg-no-repeat bg-cover bg-center shrink-0 flex flex-col justify-end transition-all duration-1000`}
            style={{
              backgroundImage: `url(${image})`,
              transform: `translateX(-${currentSlide * 100}%)`,
            }}
          >
            <div className='md:p-8 p-3 space-y-2 w-full flex justify-between items-end'>
              <div className='max-w-3xl space-y-2 bg-[rgba(0,0,0,0.5)] rounded-xl p-2 md:p-5'>
                <h1 className='text-3xl md:text-6xl'>{title}</h1>
                <p className='text-base md:text-2xl'>
                  {overview.slice(0, 50)}....
                </p>

                <RatingBadge rating={vote_average} voteCount={vote_count} />

                <Button
                  text={'View Details'}
                  variant='secondary'
                  onClick={() => handleViewDetails(id)}
                />
              </div>
            </div>
          </div>
        );
      })}

      <div className='absolute bottom-5 right-2 md:right-0'>
        <button
          className='text-3xl md:text-5xl cursor-pointer'
          onClick={handlePrevSlide}
        >
          <RxCaretLeft />
        </button>
        <button
          className='text-3xl md:text-5xl cursor-pointer'
          onClick={handleNextSlide}
        >
          <RxCaretRight />
        </button>
      </div>
    </div>
  );
}

export default Carousel;
