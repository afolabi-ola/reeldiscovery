import { useState } from 'react';
import { IoIosMoon, IoIosSunny } from 'react-icons/io';

function ThemeToggle() {
  const [theme, setTheme] = useState('light');

  const handleToggleTheme = () => {
    document.documentElement.classList.toggle('dark');
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <button className='text-3xl cursor-pointer' onClick={handleToggleTheme}>
      {theme === 'light' ? <IoIosMoon /> : <IoIosSunny />}
    </button>
  );
}

export default ThemeToggle;
