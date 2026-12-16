import {useRef,useState,useEffect} from 'react';import {Play,Pause,Maximize,Volume2,VolumeX} from 'lucide-react';import {cakeVideos} from '../config'
export default function CakeVideo(){const [k,setK]=useState(0);const v=useRef<HTMLVideoElement>(null);const box=useRef<HTMLDivElement>(null)
  const [pl,setPl]=useState(false);const [t,setT]=useState(0);const [d,setD]=useState(0);const [mu,setMu]=useState(false);const [err,setErr]=useState(false)
  useEffect(()=>{setPl(false);setT(0);setErr(false)},[k])
  const tog=()=>{const e=v.current!;e.paused?e.play():e.pause()}
  const fs=()=>{const e:any=v.current;const b=box.current as any;if(document.fullscreenElement)document.exitFullscreen();else if(b?.requestFullscreen)b.requestFullscreen();else e?.webkitEnterFullscreen?.()}
  return <section className="px-6 py-28" style={{background:'radial-gradient(ellipse at 50% 40%,#24113F,#120B25 70%)'}}><div className="mx-auto max-w-3xl text-center">
    <h2 className="font-serif text-4xl leading-tight sm:text-6xl">And Here's a Little Moment Worth Replaying.</h2>
    <div ref={box} className="relative mx-auto mt-12 overflow-hidden rounded-3xl bg-black shadow-[0_0_80px_rgba(185,160,232,.35)] ring-1 ring-lav/40 sm:max-w-md">
      <video key={cakeVideos[k].src} ref={v} src={cakeVideos[k].src} poster={cakeVideos[k].poster} playsInline preload="metadata" muted={mu} className="max-h-[75vh] w-full bg-black object-contain"
        onPlay={()=>setPl(true)} onPause={()=>setPl(false)} onEnded={()=>setPl(false)} onTimeUpdate={e=>setT(e.currentTarget.currentTime)} onLoadedMetadata={e=>setD(e.currentTarget.duration)} onError={()=>setErr(true)} onClick={tog}/>
      {err&&<p role="alert" className="absolute inset-0 grid place-items-center bg-midnight p-6 text-sm text-blush">Video not found. Put your file at public/assets/video and update config.ts.</p>}
      {!pl&&!err&&<button onClick={tog} aria-label="Play video" className="absolute inset-0 grid place-items-center bg-midnight/30"><span className="grid h-20 w-20 place-items-center rounded-full border border-blush bg-violet/60 backdrop-blur"><Play size={30} className="translate-x-0.5"/></span></button>}
      <div className="glass absolute inset-x-3 bottom-3 flex items-center gap-3 rounded-full px-4 py-2">
        <button onClick={tog} aria-label={pl?'Pause':'Play'}>{pl?<Pause size={18}/>:<Play size={18}/>}</button>
        <input type="range" aria-label="Seek" min={0} max={d||1} step={.1} value={t} onChange={e=>{v.current!.currentTime=+e.target.value}} className="h-1 flex-1 accent-[#B9A0E8]"/>
        <button onClick={()=>setMu(!mu)} aria-label={mu?'Unmute':'Mute'}>{mu?<VolumeX size={18}/>:<Volume2 size={18}/>}</button>
        <button onClick={fs} aria-label="Fullscreen"><Maximize size={18}/></button></div></div>
    <div className="mt-6 flex justify-center gap-3">{cakeVideos.map((c,n)=><button key={c.src} onClick={()=>setK(n)} aria-pressed={n===k} className={`btn !py-1.5 text-sm ${n===k?'!bg-lav !text-midnight':''}`}>{c.label}</button>)}</div>
    <p className="mt-10 font-serif text-xl italic text-blush">Some moments are simply too beautiful to leave in the past.</p></div></section>}
