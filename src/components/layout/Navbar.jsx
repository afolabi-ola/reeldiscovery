import { useState } from 'react';
import { Link } from 'react-router';
import Logo from '../../assets/images/Movie Explorer Compass Reel Logo.png';
import Button from '../ui/Button';
import CustomLink from '../ui/CustomLink';
import ThemeToggle from '../ui/ThemeToggle';
import { FiMenu, FiX } from 'react-icons/fi';

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleMenuToggle = () => {
    setIsMenuOpen((prev) => !prev);
  };

  return (
    <nav className='w-full flex md:w-[80%] justify-between items-center p-3 md:rounded-2xl fixed md:top-8 bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-lg shadow-slate-600 dark:shadow-2xl dark:shadow-black  md:right-1/2 md:translate-x-1/2 z-9999 border-b border-b-slate-500 md:border-0'>
      <Link to='/' className='w-10 h-10 rounded-full overflow-hidden'>
        <img src={Logo} alt='logo' className='w-full h-full' />
      </Link>

      <ul
        className={`${isMenuOpen ? 'grid' : 'hidden'} absolute bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-slate-100 w-full left-0 top-full mt-0.5  shadow-2xl rounded-b-2xl p-4 gap-2 md:gap-6 md:flex md:static md:w-auto md:p-0`}
      >
        <CustomLink text={'Home'} loc={'/'} />
        <CustomLink text={'About'} loc={'/about'} />
        <CustomLink text={'FAQs'} loc={'/faqs'} />
        <CustomLink text={'Movies'} loc={'/movies'} />
        <li className='border-t border-slate-300 dark:border-slate-700 pt-2 md:hidden'>
          <Button
            text={'Sign In'}
            className='bg-transparent! focus-within:ring-0! focus-within:ring-offset-0! focus:outline-none! w-full text-slate-900! dark:text-slate-100!'
          />
        </li>
      </ul>

      <div className='flex gap-4 items-center'>
        <button onClick={handleMenuToggle} className='block md:hidden'>
          {isMenuOpen ? <FiX /> : <FiMenu />}
        </button>

        <ThemeToggle />
        <Button
          text={'Sign In'}
          variant='secondary'
          className='hidden md:block'
        />
      </div>
    </nav>
  );
}

export default Navbar;
