import {motion} from 'framer-motion';import Stars from './Stars'
export default function Intro({onEnter}:{onEnter:()=>void}){
  return <motion.div className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden px-6 text-center" style={{background:'radial-gradient(ellipse at 50% 30%,#24113F,#120B25 70%)'}}
    exit={{opacity:0,scale:1.15,filter:'blur(14px)'}} transition={{duration:1.1,ease:[.7,0,.2,1]}}>
    <Stars density={180}/>
    <div className="absolute h-72 w-72 rounded-full bg-lav/20 blur-3xl"/>
    <motion.h1 initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:1.4,delay:.4}} className="relative font-serif text-3xl italic sm:text-5xl">Something special is waiting for you...</motion.h1>
    <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1.4,duration:1.2}} className="relative mt-4 font-hand text-2xl text-blush">Made just for Sravya.</motion.p>
    <motion.button initial={{opacity:0}} animate={{opacity:1}} transition={{delay:2.2,duration:1}} onClick={onEnter} className="btn relative mt-12">Enter Your Little Universe →</motion.button>
  </motion.div>}
