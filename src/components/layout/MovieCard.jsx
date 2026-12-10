import ImageOne from '../../assets/images/img3.jpg';
import Button from '../ui/Button';
import RatingBadge from '../ui/RatingBadge';
import Badge from '../ui/Badge';
import { Link } from 'react-router';

export default function MovieCard({
  image = ImageOne,
  title = 'Movie One',
  rating = 5.8,
  mediaType = 'movie',
  id,
}) {
  return (
    <div className='w-62.5 min-h-125 h-full  overflow-hidden space-y-3 shadow-2xl bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-slate-100 rounded-tr-2xl rounded-b-2xl'>
      <div className='w-full max-h-80 h-[70%]'>
        <img src={image} alt={`${title} poster`} className='w-full h-full' />
      </div>

      <div className='px-2 space-x-0.5 space-y-4'>
        <div className='flex gap-2 capitalize'>
          <RatingBadge rating={rating} />
          <Badge text={mediaType === 'tv' ? 'series' : mediaType} />
        </div>

        <h1 className='font-bold'>{title}</h1>

        <Link to={`/${mediaType === 'tv' ? 'series' : 'movie'}-details/${id}`}>
          <Button text={'View More'} variant='primary' />
        </Link>
      </div>
    </div>
  );
}
