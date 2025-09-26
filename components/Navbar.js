import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function Navbar(){ 
  const [dark, setDark] = useState(true);
  useEffect(()=>{
    const stored = localStorage.getItem('theme');
    const isDark = stored ? stored === 'dark' : true;
    setDark(isDark);
    if(isDark) document.documentElement.classList.add('dark'); else document.documentElement.classList.remove('dark');
  },[]);
  function toggle(){ const nd = !dark; setDark(nd); if(nd){ document.documentElement.classList.add('dark'); localStorage.setItem('theme','dark'); } else { document.documentElement.classList.remove('dark'); localStorage.setItem('theme','light'); } }
  return (
    <header className='border-b border-neutral-800 dark:border-neutral-700 bg-transparent'>
      <div className='max-w-6xl mx-auto px-6 flex items-center justify-between py-4'>
        <div className='flex items-center gap-3'>
          <img src='/assets/logo.svg' alt='logo' className='h-8 w-8' />
          <span className='text-lg font-semibold text-primary'>DuplicateFinder</span>
        </div>
        <nav className='hidden md:flex items-center gap-8 text-sm'>
          <a href="#features">Features</a>

          <Link href='/download'>Download</Link>
          <Link href='/pricing'>Pricing</Link>
          <Link href='/about'>About</Link>
          <Link href='/contact'>Contact</Link>
        </nav>
        <div className='flex items-center gap-3'>
          <button onClick={toggle} className='p-2 rounded-md border border-primary text-primary hover:bg-primary hover:text-white transition' aria-label='Toggle theme'>{dark? '☀️':'🌙'}</button>
          <a href='/download' className='hidden md:inline-block'><button className='px-4 py-2 bg-primary text-white rounded-md shadow'>Download</button></a>
        </div>
      </div>
    </header>
  );
}
