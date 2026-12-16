import {motion} from 'framer-motion';import Stars from './Stars';import Cake from './Cake'
const words=['HAPPY','BIRTHDAY,','SRAVYA.']
export default function Hero(){
  return <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center" style={{background:'radial-gradient(ellipse at 50% 20%,#24113F,#120B25 75%)'}}>
    <Stars density={110}/><div className="absolute -top-20 h-96 w-96 rounded-full bg-lav/15 blur-3xl"/>
    <motion.div initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{delay:.3,duration:1.2}} className="relative"><Cake/></motion.div>
    <h1 className="relative mt-6 font-serif text-5xl font-bold leading-[1.05] sm:text-7xl md:text-8xl">
      {words.map((w,i)=><motion.span key={w} className="mr-4 inline-block bg-gradient-to-b from-silver to-lav bg-clip-text text-transparent" initial={{opacity:0,y:50,filter:'blur(10px)'}} animate={{opacity:1,y:0,filter:'blur(0px)'}} transition={{delay:.8+i*.35,duration:1}}>{w}</motion.span>)}</h1>
    <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:2.2}} className="relative mt-6 max-w-md font-serif text-xl italic text-blush">Today deserves a little extra magic.</motion.p>
    <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:2.8}} className="relative mt-4 font-hand text-2xl text-lav">A little something, made especially for you. 💜</motion.p>
  </section>}
