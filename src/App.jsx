import Navbar from './components/layout/Navbar';

function App() {
  return (
    <div>
      <header className='relative h-28 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100'>
        <Navbar />
      </header>

      <main className='border-3 border-red-500 w-full h-full min-h-lvh bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 p-6'>
        <h1>Hello World</h1>
      </main>
    </div>
  );
}

export default App;
