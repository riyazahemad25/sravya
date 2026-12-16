import {useEffect,useState} from 'react';import {motion} from 'framer-motion'
const LETTER=`Hey Sravya,

First of all, a very, very happy birthday to you!

I genuinely wish I could have called you or met you today to wish you in person.

Unfortunately, my health hasn't been allowing me to do that. But I didn't want your special day to pass without making something for you.

So I decided to create this little corner of the internet just for your birthday.

I hope this new chapter brings you endless happiness, good health, beautiful experiences and everything you've been wishing for.

Keep smiling, keep being yourself, and never stop chasing the things that make you happy.

You deserve a beautiful year ahead.

Happy Birthday once again, Sravya!

And of course... Borahae! 💜`
export default function Letter(){const [open,setOpen]=useState(false);const [n,setN]=useState(0)
  useEffect(()=>{if(!open)return;const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;if(reduce){setN(LETTER.length);return}
    const id=setInterval(()=>setN(x=>{if(x>=LETTER.length){clearInterval(id);return x}return x+2}),28);return()=>clearInterval(id)},[open])
  return <section className="px-6 py-28"><div className="mx-auto max-w-xl text-center">
    <h2 className="font-serif text-4xl sm:text-5xl">A Few Words From Me...</h2>
    {!open?<button onClick={()=>setOpen(true)} aria-label="Open the letter" className="group relative mx-auto mt-14 block h-44 w-72 rounded-lg bg-violet shadow-[0_0_50px_rgba(185,160,232,.3)] ring-1 ring-lav/50 transition hover:-translate-y-1">
      <span className="absolute inset-x-0 top-0 h-24 origin-top bg-[#2c1650] [clip-path:polygon(0_0,100%_0,50%_100%)] transition group-hover:[transform:rotateX(25deg)]"/>
      <span className="absolute left-1/2 top-[74px] grid h-9 w-9 -translate-x-1/2 place-items-center rounded-full bg-blush text-midnight">💜</span>
      <span className="absolute bottom-3 w-full font-hand text-xl text-blush">Tap to open</span></button>
    :<motion.div initial={{opacity:0,y:40,rotateX:-30}} animate={{opacity:1,y:0,rotateX:0}} transition={{duration:.9}} className="mt-12 rounded-2xl bg-silver p-8 text-left text-violet shadow-2xl shadow-black/50 sm:p-10" style={{minHeight:380}}>
      <p className="whitespace-pre-wrap font-serif text-[1.05rem] leading-8" aria-label={LETTER}>{LETTER.slice(0,n)}<span className="animate-pulse">|</span></p></motion.div>}</div></section>}
