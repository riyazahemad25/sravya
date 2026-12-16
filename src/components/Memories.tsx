import {useEffect,useState} from 'react';import {AnimatePresence,motion} from 'framer-motion';import {X,ChevronLeft,ChevronRight} from 'lucide-react';import {photos,timeline} from '../config'
export default function Memories(){const [o,setO]=useState<number|null>(null)
  useEffect(()=>{if(o===null)return;const k=(e:KeyboardEvent)=>{if(e.key==='Escape')setO(null);if(e.key==='ArrowRight')setO(n=>((n??0)+1)%photos.length);if(e.key==='ArrowLeft')setO(n=>((n??0)-1+photos.length)%photos.length)};addEventListener('keydown',k);return()=>removeEventListener('keydown',k)},[o])
  return <section className="px-6 py-28"><div className="mx-auto max-w-6xl">
    <h2 className="max-w-2xl font-serif text-4xl leading-tight sm:text-6xl">Some Moments Deserve Their Own Little Space.</h2>
    <div className="mt-16 columns-1 gap-8 sm:columns-2">{photos.map((p,n)=>
      <motion.button key={p.src} onClick={()=>setO(n)} aria-label={`Open photo: ${p.caption}`} whileHover={{rotate:0,y:-6,scale:1.02}} initial={{rotate:n%2?2.5:-2.5}} className="mb-10 block w-full break-inside-avoid bg-silver p-3 pb-4 text-left shadow-2xl shadow-black/50" style={{borderRadius:6}}>
        <img src={p.src} alt={p.alt} loading="lazy" className={`w-full object-cover object-top ${p.size==='tall'?'aspect-[3/4]':'aspect-[4/5]'}`} style={{borderRadius:3}}/>
        <span className="mt-3 block font-hand text-2xl text-violet">{p.caption}</span></motion.button>)}</div>
    <div className="mt-10 overflow-x-auto pb-6" tabIndex={0} aria-label="Memory timeline"><ol className="relative flex min-w-max gap-16 px-2 pt-8"><div className="absolute left-0 right-0 top-[38px] h-px bg-lav/40"/>
      {timeline.map(t=><li key={t.date} className="relative w-56"><span className="absolute -top-[2px] left-0 h-3 w-3 rounded-full bg-blush shadow-[0_0_14px_#E8C7E8]"/><p className="pt-8 font-serif text-xl text-blush">{t.date}</p><p className="mt-1 text-sm text-silver/70">{t.text}</p></li>)}</ol></div></div>
    <AnimatePresence>{o!==null&&<motion.div role="dialog" aria-modal="true" aria-label="Photo viewer" className="fixed inset-0 z-[70] grid place-items-center bg-midnight/95 p-4" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setO(null)}>
      <img src={photos[o].src} alt={photos[o].alt} className="max-h-[85vh] max-w-full rounded-lg object-contain" onClick={e=>e.stopPropagation()}/>
      <p className="absolute bottom-6 font-hand text-2xl text-blush">{photos[o].caption}</p>
      <button aria-label="Close" className="btn absolute right-4 top-4 !p-3" onClick={()=>setO(null)}><X size={18}/></button>
      <button aria-label="Previous" className="btn absolute left-3 !p-3" onClick={e=>{e.stopPropagation();setO((o-1+photos.length)%photos.length)}}><ChevronLeft size={18}/></button>
      <button aria-label="Next" className="btn absolute right-3 !p-3" onClick={e=>{e.stopPropagation();setO((o+1)%photos.length)}}><ChevronRight size={18}/></button></motion.div>}</AnimatePresence></section>}
