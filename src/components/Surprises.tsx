import {useState} from 'react';import {AnimatePresence,motion} from 'framer-motion';import {Heart} from 'lucide-react';import Cake from './Cake'
export default function Surprises(){
  const [lit,setLit]=useState(true);const [star,setStar]=useState(0);const [gift,setGift]=useState(false);const [msg,setMsg]=useState(false);const [hearts,setHearts]=useState<{id:number;x:number}[]>([])
  const burst=()=>{const b=Date.now();setHearts(h=>[...h,...Array.from({length:6},(_,i)=>({id:b+i,x:20+Math.random()*60}))]);setTimeout(()=>setHearts(h=>h.filter(x=>x.id<b)),2600)}
  const card='glass flex flex-col items-center rounded-3xl p-8 text-center'
  return <section className="relative px-6 py-28" onClick={burst}>
    <div className="mx-auto max-w-5xl"><h2 className="text-center font-serif text-4xl sm:text-5xl">A Few Little Surprises</h2>
      <div className="mt-14 grid gap-6 md:grid-cols-2">
        <div className={card}><Cake lit={lit}/><p className="mt-4 text-silver/70">{lit?'Make a wish, then blow them out.':'Wish received. 💜'}</p><button className="btn mt-4" onClick={()=>setLit(!lit)}>{lit?'Blow out the candles':'Light them again'}</button></div>
        <div className={card}><p className="font-serif text-2xl">Make a wish</p><p className="mt-2 text-silver/70">Close your eyes. Then send it up.</p><button className="btn mt-6" onClick={()=>setStar(s=>s+1)}>Wish on a star</button></div>
        <div className={card}><button onClick={()=>setGift(true)} aria-label="Open the gift" disabled={gift} className="relative h-36 w-36">
          <motion.span className="absolute inset-x-0 top-0 z-10 h-10 origin-left rounded-md bg-lav" animate={gift?{rotate:-35,y:-30,x:-18}:{}}/>
          <span className="absolute inset-x-1 bottom-0 top-9 rounded-md bg-violet ring-1 ring-lav"/><span className="absolute bottom-0 left-1/2 top-0 w-4 -translate-x-1/2 bg-blush/80"/></button>
          <AnimatePresence mode="wait">{gift?<motion.p key="a" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} className="mt-6 font-serif text-xl italic text-blush">You are someone people are lucky to know. Happy Birthday, Sravya.</motion.p>:<p key="b" className="mt-6 text-silver/70">A mystery gift. Tap to open.</p>}</AnimatePresence></div>
        <div className={card}><p className="font-serif text-2xl">One more thing</p>
          {msg?<motion.p initial={{opacity:0}} animate={{opacity:1}} className="mt-4 font-hand text-2xl text-blush">May every little thing you hope for find its way to you this year.</motion.p>:<button className="btn mt-6" onClick={()=>setMsg(true)}>Reveal a wish</button>}</div></div></div>
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[60] overflow-hidden">{hearts.map(h=><motion.span key={h.id} className="absolute bottom-0 text-lav" style={{left:`${h.x}%`}} initial={{y:0,opacity:.9}} animate={{y:-500,opacity:0}} transition={{duration:2.4}}><Heart size={20} fill="currentColor"/></motion.span>)}
      {star>0&&<motion.span key={star} className="absolute left-[10%] top-[10%] h-0.5 w-32 origin-right bg-gradient-to-l from-silver to-transparent shadow-[0_0_12px_#F5F0FF]" style={{rotate:'28deg'}} initial={{x:0,y:0,opacity:1}} animate={{x:'80vw',y:'45vh',opacity:0}} transition={{duration:1.6,ease:'easeIn'}}/>}</div></section>}
