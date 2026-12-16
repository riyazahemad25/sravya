export default function Cake({lit=true,size=180}:{lit?:boolean;size?:number}){
  return <svg viewBox="0 0 200 200" width={size} height={size} role="img" aria-label={lit?'Birthday cake with lit candles':'Birthday cake, candles blown out'} className="mx-auto">
    <ellipse cx="100" cy="182" rx="82" ry="9" fill="#000" opacity=".35"/>
    <rect x="28" y="122" width="144" height="56" rx="10" fill="#24113F" stroke="#B9A0E8" strokeWidth="1.5"/>
    <rect x="44" y="86" width="112" height="42" rx="9" fill="#3a1f66" stroke="#E8C7E8" strokeWidth="1.5"/>
    <path d="M28 138q18 14 36 0t36 0 36 0 36 0" fill="none" stroke="#E8C7E8" strokeWidth="3"/>
    {[70,100,130].map(x=><g key={x}><rect x={x-3} y="62" width="6" height="26" rx="2" fill="#F5F0FF"/>
      {lit?<ellipse cx={x} cy="54" rx="5" ry="9" fill="#E8C7E8" className="flame" style={{transformOrigin:`${x}px 62px`}}/>
      :<path d={`M${x} 58q-6-10 2-18`} stroke="#B9A0E8" strokeWidth="1.5" fill="none" opacity=".5"/>}</g>)}
  </svg>}
