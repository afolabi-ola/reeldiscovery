import Logo from '../../assets/images/Movie Explorer Compass Reel Logo.png';
import Button from '../ui/Button';
import CustomLink from '../ui/CustomLink';
import ThemeToggle from '../ui/ThemeToggle';

function Navbar() {
  return (
    <nav className='flex w-[80%] justify-between items-center p-3 rounded-2xl fixed top-8 bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-lg shadow-slate-600 dark:shadow-2xl dark:shadow-black  right-1/2 translate-x-1/2'>
      <div className='w-10 h-10 rounded-full overflow-hidden'>
        <img src={Logo} alt='logo' className='w-full h-full' />
      </div>

      <ul className='flex gap-6'>
        <CustomLink text={'Home'} loc={'#'} />
        <CustomLink text={'About'} loc={'#'} />
        <CustomLink text={'FAQs'} loc={'#'} />
        <CustomLink text={'Movies'} loc={'#'} />
      </ul>

      <div className='flex gap-4 items-center'>
        <ThemeToggle />
        <Button text={'Sign In'} variant='secondary' />
      </div>
    </nav>
  );
}

export default Navbar;
