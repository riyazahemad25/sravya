import Stars from './Stars'
export default function Finale({onReplay}:{onReplay:()=>void}){
  return <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center" style={{background:'radial-gradient(ellipse at 50% 60%,#2d1555,#120B25 70%)'}}>
    <Stars density={200}/>
    <h2 className="relative max-w-3xl font-serif text-4xl leading-tight sm:text-6xl">May this year be as beautiful as the dreams you carry.</h2>
    <p className="relative mt-8 font-serif text-2xl italic text-blush">Keep shining, Sravya.</p>
    <p className="relative mt-2 text-lg">Happy Birthday! 💜</p>
    <p className="relative mt-10 font-hand text-3xl text-lav">Borahae. Always keep smiling.</p>
    <button onClick={onReplay} className="btn relative mt-12">Experience Again ↗</button></section>}
