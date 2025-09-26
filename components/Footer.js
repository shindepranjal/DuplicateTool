export default function Footer(){
  return (
    <footer className='border-t border-neutral-800 dark:border-neutral-700 mt-12'>
      <div className='max-w-6xl mx-auto px-6 py-8 text-sm text-neutral-400 flex flex-col md:flex-row justify-between items-center gap-4'>
        <div>© {new Date().getFullYear()} DuplicateFinder. All rights reserved.</div>
        <div className='flex gap-4'><a href='/terms'>Terms</a><a href='/privacy'>Privacy</a><a href='/support'>Support</a></div>
      </div>
    </footer>
  );
}
