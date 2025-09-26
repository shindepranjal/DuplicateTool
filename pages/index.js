// import Button from '../components/Button'; 
// import { motion } from 'framer-motion';
// export default function Home(){ return (<>
//   <section className='relative overflow-hidden hero-bg'>
//     <div className='max-w-6xl mx-auto px-6 py-20 flex flex-col lg:flex-row items-center gap-10'>
//       <div className='flex-1'>
//         <h1 className='text-5xl lg:text-6xl font-bold leading-tight text-white'>Find & Remove Duplicate Images — Fast.</h1>
//         <p className='mt-6 text-lg text-neutral-200 max-w-2xl'>DuplicateFinder detects exact and similar images, previews them, and helps you remove duplicates in one click. Works offline, cross-platform.</p>
//         <div className='mt-8 flex flex-wrap gap-4'>
//           <a href='/download'><Button className='bg-white text-black px-6 py-3'>Download for Windows</Button></a>
//           <a href='/download'><Button className='border border-white text-white px-6 py-3'>Download for Mac</Button></a>
//           <a href='/pricing'><Button className='bg-primary text-white px-6 py-3'>Pricing</Button></a>
//         </div>
//         <div className='mt-6 text-sm text-neutral-300'>By downloading you agree to our <a className='underline' href='/privacy'>privacy policy</a>.</div>
//       </div>
//       <div className='w-full lg:w-1/2'>
//         <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:0.6}} className='bg-neutral-900 dark:bg-white rounded-xl shadow-2xl p-6'>
//           <img src='/assets/hero-mock.png' alt='app preview' className='rounded-md w-full' />
//         </motion.div>
//       </div>
//     </div>
//   </section>
//   <section id='features' className='max-w-6xl mx-auto px-6 py-16'>
//     <h2 className='text-3xl text-primary font-bold text-center mb-8'>Key Features</h2>
//     <div className='grid md:grid-cols-3 gap-8'>
//       <div className='p-6 bg-neutral-900 dark:bg-white rounded-xl shadow'><h3 className='text-xl font-semibold text-orange-400 mb-2'>Fast Scanning</h3><p className='text-neutral-300 dark:text-neutral-700'>Optimized hashing engine finds duplicates quickly.</p></div>
//       <div className='p-6 bg-neutral-900 dark:bg-white rounded-xl shadow'><h3 className='text-xl font-semibold text-orange-400 mb-2'>Preview & Restore</h3><p className='text-neutral-300 dark:text-neutral-700'>See originals vs duplicates before deleting.</p></div>
//       <div className='p-6 bg-neutral-900 dark:bg-white rounded-xl shadow'><h3 className='text-xl font-semibold text-orange-400 mb-2'>Privacy-first</h3><p className='text-neutral-300 dark:text-neutral-700'>All scanning happens locally on your device.</p></div>
//     </div>
//   </section>
//   <section className='bg-gradient-to-b from-neutral-950 to-black py-16'>
//     <div className='max-w-6xl mx-auto px-6'>
//       <h2 className='text-3xl text-primary font-bold text-center mb-10'>How it works</h2>
//       <div className='grid md:grid-cols-3 gap-6'>
//         <div className='p-6 bg-neutral-900 dark:bg-white rounded-xl shadow'><strong>1. Add photos/folders</strong><p className='mt-2 text-neutral-300 dark:text-neutral-700'>Drag & drop or pick folders to scan.</p></div>
//         <div className='p-6 bg-neutral-900 dark:bg-white rounded-xl shadow'><strong>2. Scan</strong><p className='mt-2 text-neutral-300 dark:text-neutral-700'>Fast scan using content hash and similarity detection.</p></div>
//         <div className='p-6 bg-neutral-900 dark:bg-white rounded-xl shadow'><strong>3. Remove duplicates</strong><p className='mt-2 text-neutral-300 dark:text-neutral-700'>Preview originals and delete duplicates in bulk.</p></div>
//       </div>
//     </div>
//   </section>
//   <section className='max-w-6xl mx-auto px-6 py-16'>
//     <h2 className='text-3xl text-primary font-bold text-center mb-8'>What users say</h2>
//     <div className='grid md:grid-cols-3 gap-6'>
//       <blockquote className='p-6 bg-neutral-900 dark:bg-white rounded-xl shadow'><p className='text-neutral-300 dark:text-neutral-700'>“Recovered 20GB — accurate and easy to use.”</p><cite className='block mt-3 text-sm text-orange-300'>— Owen M.</cite></blockquote>
//       <blockquote className='p-6 bg-neutral-900 dark:bg-white rounded-xl shadow'><p className='text-neutral-300 dark:text-neutral-700'>“Saved me hours of cleanup. Highly recommended.”</p><cite className='block mt-3 text-sm text-orange-300'>— Ryne C.</cite></blockquote>
//       <blockquote className='p-6 bg-neutral-900 dark:bg-white rounded-xl shadow'><p className='text-neutral-300 dark:text-neutral-700'>“Works great on Windows and Mac.”</p><cite className='block mt-3 text-sm text-orange-300'>— Antony H.</cite></blockquote>
//     </div>
//   </section>
//   <section className='max-w-6xl mx-auto px-6 py-16'>
//     <h2 className='text-3xl text-primary font-bold text-center mb-8'>FAQ</h2>
//     <div className='max-w-3xl mx-auto space-y-4'>
//       <details className='p-4 bg-neutral-900 rounded-lg'><summary className='cursor-pointer text-orange-400 font-semibold'>How to delete duplicate photos?</summary><p className='mt-2 text-neutral-300'>Run a scan, preview results, and click delete on checked duplicates.</p></details>
//       <details className='p-4 bg-neutral-900 rounded-lg'><summary className='cursor-pointer text-orange-400 font-semibold'>Is it offline?</summary><p className='mt-2 text-neutral-300'>Yes — all processing stays on your machine.</p></details>
//     </div>
//   </section>
//   <section className='py-16 bg-gradient-to-b from-neutral-950 to-black'><div className='max-w-6xl mx-auto px-6 text-center'><h3 className='text-2xl text-primary font-bold mb-4'>Ready to free up space?</h3><a href='/download'><Button className='bg-primary text-white'>Download DuplicateFinder</Button></a></div></section>
// </>); }





import Button from '../components/Button'; 
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className='relative overflow-hidden hero-bg'>
        <div className='max-w-6xl mx-auto px-6 py-20 flex flex-col lg:flex-row items-center gap-10'>
          <div className='flex-1'>
            <h1 className='text-5xl lg:text-6xl font-bold leading-tight text-white'>
              Find & Remove Duplicate Images — Fast.
            </h1>
            <p className='mt-6 text-lg text-neutral-200 max-w-2xl'>
              DuplicateFinder detects exact and similar images, previews them, and helps you remove duplicates in one click. Works offline, cross-platform.
            </p>
            <div className='mt-8 flex flex-wrap gap-4'>
              <a href='/download'><Button className='bg-white text-black px-6 py-3'>Download for Windows</Button></a>
              <a href='/download'><Button className='border border-white text-white px-6 py-3'>Download for Mac</Button></a>
              <a href='/pricing'><Button className='bg-primary text-white px-6 py-3'>Pricing</Button></a>
            </div>
            <div className='mt-6 text-sm text-neutral-300'>
              By downloading you agree to our <a className='underline' href='/privacy'>privacy policy</a>.
            </div>
          </div>
          <div className='w-full lg:w-1/2'>
            <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:0.6}} className='bg-neutral-900 dark:bg-white rounded-xl shadow-2xl p-6'>
              <img src='/assets/hero-mock.png' alt='app preview' className='rounded-md w-full' />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id='features' className='max-w-6xl mx-auto px-6 py-16'>
        <h2 className='text-3xl text-primary font-bold text-center mb-8'>Key Features</h2>
        <div className='grid md:grid-cols-3 gap-8'>
          <div className='p-6 bg-neutral-900 dark:bg-white rounded-xl shadow flex flex-col items-center text-center'>
            <div className='text-4xl mb-4'>⚡</div>
            <h3 className='text-xl font-semibold text-orange-400 mb-2'>Fast Scanning</h3>
            <p className='text-neutral-300 dark:text-neutral-900'>Optimized hashing engine finds duplicates quickly.</p>
          </div>
          <div className='p-6 bg-neutral-900 dark:bg-white rounded-xl shadow flex flex-col items-center text-center'>
            <div className='text-4xl mb-4'>🔍</div>
            <h3 className='text-xl font-semibold text-orange-400 mb-2'>Preview & Restore</h3>
            <p className='text-neutral-300 dark:text-neutral-900'>See originals vs duplicates before deleting.</p>
          </div>
          <div className='p-6 bg-neutral-900 dark:bg-white rounded-xl shadow flex flex-col items-center text-center'>
            <div className='text-4xl mb-4'>🔒</div>
            <h3 className='text-xl font-semibold text-orange-400 mb-2'>Privacy-first</h3>
            <p className='text-neutral-300 dark:text-neutral-900'>All scanning happens locally on your device.</p>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className='bg-gradient-to-b from-neutral-950 to-black py-16'>
        <div className='max-w-6xl mx-auto px-6'>
          <h2 className='text-3xl text-primary font-bold text-center mb-10'>How it works</h2>
          <div className='grid md:grid-cols-3 gap-6'>
            <div className='p-6 bg-neutral-900 dark:bg-white rounded-xl shadow flex flex-col items-center text-center'>
              <div className='text-4xl mb-2'>📂</div>
              <strong className='text-neutral-200 dark:text-neutral-900 text-lg'>1. Add photos/folders</strong>
              <p className='mt-2 text-neutral-300 dark:text-neutral-900'>Drag & drop or pick folders to scan.</p>
            </div>
            <div className='p-6 bg-neutral-900 dark:bg-white rounded-xl shadow flex flex-col items-center text-center'>
              <div className='text-4xl mb-2'>⚡</div>
              <strong className='text-neutral-200 dark:text-neutral-900 text-lg'>2. Scan</strong>
              <p className='mt-2 text-neutral-300 dark:text-neutral-900'>Fast scan using content hash and similarity detection.</p>
            </div>
            <div className='p-6 bg-neutral-900 dark:bg-white rounded-xl shadow flex flex-col items-center text-center'>
              <div className='text-4xl mb-2'>🧹</div>
              <strong className='text-neutral-200 dark:text-neutral-900 text-lg'>3. Remove duplicates</strong>
              <p className='mt-2 text-neutral-300 dark:text-neutral-900'>Preview originals and delete duplicates in bulk.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className='max-w-6xl mx-auto px-6 py-16'>
        <h2 className='text-3xl text-primary font-bold text-center mb-8'>What users say</h2>
        <div className='grid md:grid-cols-3 gap-6'>
          <blockquote className='p-6 bg-neutral-900 dark:bg-white rounded-xl shadow'>
            <p className='text-neutral-300 dark:text-neutral-900'>“Recovered 20GB — accurate and easy to use.”</p>
            <cite className='block mt-3 text-sm text-orange-300'>— Owen M.</cite>
          </blockquote>
          <blockquote className='p-6 bg-neutral-900 dark:bg-white rounded-xl shadow'>
            <p className='text-neutral-300 dark:text-neutral-900'>“Saved me hours of cleanup. Highly recommended.”</p>
            <cite className='block mt-3 text-sm text-orange-300'>— Ryne C.</cite>
          </blockquote>
          <blockquote className='p-6 bg-neutral-900 dark:bg-white rounded-xl shadow'>
            <p className='text-neutral-300 dark:text-neutral-900'>“Works great on Windows and Mac.”</p>
            <cite className='block mt-3 text-sm text-orange-300'>— Antony H.</cite>
          </blockquote>
        </div>
      </section>

      {/* FAQ */}
      <section className='max-w-6xl mx-auto px-6 py-16'>
        <h2 className='text-3xl text-primary font-bold text-center mb-8'>FAQ</h2>
        <div className='max-w-3xl mx-auto space-y-4'>
          <details className='p-4 bg-neutral-900 dark:bg-white rounded-lg'>
            <summary className='cursor-pointer text-orange-400 font-semibold'>How to delete duplicate photos?</summary>
            <p className='mt-2 text-neutral-300 dark:text-neutral-900'>Run a scan, preview results, and click delete on checked duplicates.</p>
          </details>
          <details className='p-4 bg-neutral-900 dark:bg-white rounded-lg'>
            <summary className='cursor-pointer text-orange-400 font-semibold'>Is it offline?</summary>
            <p className='mt-2 text-neutral-300 dark:text-neutral-900'>Yes — all processing stays on your machine.</p>
          </details>
        </div>
      </section>

      {/* Call to Action with Video */}
      <section className='py-16 bg-gradient-to-b from-neutral-950 to-black'>
        <div className='max-w-6xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-8'>
          <div className='flex-1'>
            <h3 className='text-2xl text-primary font-bold mb-4'>Ready to free up space?</h3>
            <p className='text-neutral-300 mb-6'>Download DuplicateFinder now and remove duplicates in just a few clicks!</p>
            <a href='/download'>
              <Button className='bg-primary text-white'>Download DuplicateFinder</Button>
            </a>
          </div>
          <div className='flex-1'>
            <video
              src='assets/guidevideo.mp4'
              autoPlay
              loop
              muted
              className='rounded-xl shadow-lg w-full'
            />
          </div>
        </div>
      </section>
    </>
  );
}

