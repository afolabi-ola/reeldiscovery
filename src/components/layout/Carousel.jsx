import { BiStar } from 'react-icons/bi';
import SlideOneImg from '../../assets/images/img1.jpg';
import SlideTwoImg from '../../assets/images/img2.jpg';
import SlideThreeImg from '../../assets/images/img3.jpg';
import SlideFourImg from '../../assets/images/img4.jpg';
import Button from '../ui/Button';
import { RxCaretLeft, RxCaretRight } from 'react-icons/rx';
import { useEffect, useState } from 'react';

const allSlidesData = [
  {
    id: 1,
    title: 'Game Of Thrones',
    description: 'A war for the throne of westros',
    rating: 8.1,
    ratingCount: 401,
    image: SlideOneImg,
  },
  {
    id: 2,
    title: 'Avengers: Endgame',
    description: 'The epic conclusion to the Avengers saga',
    rating: 10.0,
    ratingCount: 800,
    image: SlideTwoImg,
  },
  {
    id: 3,
    title: 'Matrix Resurrections',
    description: 'A new chapter in the Matrix universe',
    rating: 5.1,
    ratingCount: 600,
    image: SlideThreeImg,
  },

  {
    id: 4,
    title: 'Bahubali: The Beginning',
    description: 'An epic tale of love and war',
    rating: 3.1,
    ratingCount: 601,
    image: SlideFourImg,
  },
];

function Carousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const handleNextSlide = () => {
    setCurrentSlide((prev) =>
      prev === allSlidesData.length - 1 ? 0 : prev + 1,
    );
  };

  const handlePrevSlide = () => {
    setCurrentSlide((prev) =>
      prev === 0 ? allSlidesData.length - 1 : prev - 1,
    );
  };

  useEffect(() => {
    const intervalId = setInterval(() => {
      handleNextSlide();
    }, 5000);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className='border border-indigo-500 dark:border-slate-900 w-full h-[62vh] md:h-[70vh] rounded-2xl flex  text-slate-100 relative overflow-hidden'>
      {allSlidesData.map((slide) => {
        const { title, description, image, rating, ratingCount, id } = slide;

        return (
          <div
            key={id}
            className={`w-full h-full bg-no-repeat bg-cover bg-center shrink-0 flex flex-col justify-end transition-all duration-1000 translate-x-[-${currentSlide * 100}%]`}
            style={{ backgroundImage: `url(${image})` }}
          >
            <div className='md:p-8 p-3 space-y-2 w-full flex justify-between items-end'>
              <div className='max-w-3xl space-y-2 bg-[rgba(0,0,0,0.5)] rounded-xl p-2 md:p-5'>
                <h1 className='text-3xl md:text-6xl'>{title}</h1>
                <p className='text-base md:text-2xl'>{description}</p>

                <div className='flex gap-2'>
                  <div className='flex items-center'>
                    <BiStar fontSize={24} />
                    <span>{rating}</span>
                  </div>
                  <span>({ratingCount}k)</span>
                </div>

                <Button text={'View Details'} variant='secondary' />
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
