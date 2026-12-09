import AllTrendingMovies from './components/layout/AllTrendingMovies';
import Carousel from './components/layout/Carousel';
import Navbar from './components/layout/Navbar';

function App() {
  return (
    <div>
      <header className='relative h-28 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100'>
        <Navbar />
      </header>

      <main className=' w-full h-full min-h-lvh bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 p-6 space-y-4'>
        <Carousel />
        <AllTrendingMovies />
      </main>
    </div>
  );
}

export default App;
