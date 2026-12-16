import {Volume2,VolumeX} from 'lucide-react';import {useAudio} from '../audio'
export default function Header(){const {playing,toggle,missing}=useAudio()
  return <header className="fixed inset-x-0 top-0 z-40 flex items-center justify-between px-5 py-4" style={{paddingTop:'max(1rem,env(safe-area-inset-top))'}}>
    <span className="font-hand text-xl text-blush">For Sravya 💜</span>
    <button onClick={toggle} aria-label={playing?'Mute music':'Play music'} title={missing?'Add music files to public/assets/music':''} className="glass grid h-10 w-10 place-items-center rounded-full">{playing?<Volume2 size={18}/>:<VolumeX size={18}/>}</button></header>}
