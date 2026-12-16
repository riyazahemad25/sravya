import {useEffect,useRef} from 'react'
export default function Stars({density=140}:{density?:number}){
  const ref=useRef<HTMLCanvasElement>(null)
  useEffect(()=>{const c=ref.current!;const x=c.getContext('2d')!;let w=0,h=0,raf=0
    const s=Array.from({length:density},()=>({x:Math.random(),y:Math.random(),r:Math.random()*1.4+.3,v:Math.random()*.00004+.00001,t:Math.random()*6}))
    const rs=()=>{const d=Math.min(devicePixelRatio,2);w=c.clientWidth;h=c.clientHeight;c.width=w*d;c.height=h*d;x.setTransform(d,0,0,d,0,0)}
    rs();addEventListener('resize',rs)
    const f=(t:number)=>{x.clearRect(0,0,w,h);for(const a of s){a.x=(a.x+a.v)%1;x.globalAlpha=.35+.65*Math.abs(Math.sin(t/1400+a.t));x.fillStyle=a.r>1.2?'#E8C7E8':'#F5F0FF';x.beginPath();x.arc(a.x*w,a.y*h,a.r,0,7);x.fill()}raf=requestAnimationFrame(f)}
    raf=requestAnimationFrame(f);return()=>{cancelAnimationFrame(raf);removeEventListener('resize',rs)}},[density])
  return <canvas ref={ref} aria-hidden className="absolute inset-0 h-full w-full"/>}
