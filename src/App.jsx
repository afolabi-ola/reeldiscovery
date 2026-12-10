import { BrowserRouter, Route, Routes } from 'react-router';
import Navbar from './components/layout/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Faqs from './pages/Faqs';
import Movies from './pages/Movies';
import MovieDetails from './pages/MovieDetails';
import SeriesDetails from './pages/SeriesDetails';

function App() {
  return (
    <BrowserRouter>
      <header className='relative h-28 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100'>
        <Navbar />
      </header>

      <main className=' w-full h-full min-h-lvh bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 p-6 space-y-4'>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/faqs' element={<Faqs />} />
          <Route path='/movies' element={<Movies />} />
          <Route path='/movie-details/:id' element={<MovieDetails />} />
          <Route path='/series-details/:id' element={<SeriesDetails />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
