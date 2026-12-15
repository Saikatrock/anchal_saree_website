import {useEffect,useRef,useState} from 'react'
import {Link} from 'react-router-dom'
import {createContext,useContext} from 'react'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)
const tones=['from-sindoor to-zari','from-peacock to-ink','from-zari to-sindoor','from-ink to-peacock']
export const StoreContext=createContext({wishlist:[],toggleWishlist:()=>{}})
export function Art({img,video,i=0,label,className='aspect-[3/4]',autoPlay=false}){
 const ref=useRef(),[on,setOn]=useState(false)
 const base=img
  ?<img src={img} alt={label||''} className={`w-full object-cover object-top ${className}`}/>
  :<div className={`w-full bg-gradient-to-br ${tones[i%4]} ${className}`} role="img" aria-label={label}/>
 useEffect(()=>{if(!autoPlay||!video)return;const el=ref.current;el?.play().catch(()=>{});return()=>el?.pause()},[autoPlay,video])
 if(!video)return base
 const play=()=>{document.querySelectorAll('video').forEach(v=>v!==ref.current&&v.pause());ref.current.play().catch(()=>{})}
 const stop=()=>ref.current.pause()
 return <div className="relative cursor-pointer overflow-hidden"
  onPointerEnter={e=>e.pointerType==='mouse'&&play()}
  onPointerLeave={e=>e.pointerType==='mouse'&&stop()}
  onClick={e=>{if(e.nativeEvent.pointerType!=='mouse')ref.current.paused?play():stop()}}>
  {base}
  <video ref={ref} src={video} muted loop playsInline preload="none" onPlaying={()=>setOn(true)} onPause={()=>setOn(false)}
   className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity ${on?'opacity-100':'opacity-0'}`}/>
 </div>
}
export function Title({children,to}){
 const ref=useRef()
 useEffect(()=>{const c=gsap.context(()=>{gsap.matchMedia().add('(prefers-reduced-motion: no-preference)',()=>{
  gsap.from(ref.current,{y:30,opacity:0,duration:.8,scrollTrigger:{trigger:ref.current,start:'top 90%'}})})});return()=>c.revert()},[])
 return <div ref={ref} className="mb-8 flex flex-wrap items-end justify-between gap-4"><h2 className="text-3xl md:text-5xl">{children}</h2>{to&&<Link className="mask-btn" to={to}>Explore all <span aria-hidden="true">↗</span></Link>}</div>
}
export const Card=({p,autoPlay=false})=>{const {wishlist,toggleWishlist}=useContext(StoreContext);const saved=wishlist.includes(p.id);const [color,setColor]=useState(p.color);const media=p.variants?.[color];return <article className="store-card relative p-2"><div className="relative overflow-hidden rounded-lg">{media&&(media.img||media.video)?<Art img={media.img} video={media.video} i={p.id} label={`${color} ${p.name}`} autoPlay={autoPlay}/>:<div className="flex aspect-[3/4] items-center justify-center bg-black/20 p-4 text-center text-sm text-white/70">Currently not available</div>}<button type="button" className="absolute right-3 top-3 grid size-10 place-items-center rounded-full bg-white/90 text-xl text-sindoor shadow" aria-label={saved?'Remove from wishlist':'Add to wishlist'} aria-pressed={saved} onClick={()=>toggleWishlist(p.id)}>{saved?'♥':'♡'}</button></div>
 <h3 className="mt-3 text-lg">{p.name}</h3><p className="font-bold text-sindoor">₹{p.price.toLocaleString('en-IN')}</p>
 <label className="mt-3 block text-sm">Choose color<select className="field mt-1 w-full" value={color} onChange={e=>setColor(e.target.value)} aria-label={`Choose color for ${p.name}`}>{(p.availableColors||[p.color]).map(option=><option key={option} value={option}>{option}</option>)}</select></label>
 <Link className="btn-glass mt-3 block text-center" to={`/order?item=${p.id}&color=${encodeURIComponent(color)}`}>Order on WhatsApp</Link></article>}
export function Slider({items,render,basis='basis-[75%] sm:basis-[45%] lg:basis-[23%]',autoPlaySequence=false}){
 const ref=useRef(),[pause,setPause]=useState(false),[activeIndex,setActiveIndex]=useState(0),[videoActive,setVideoActive]=useState(false)
 const move=d=>{const el=ref.current,step=el.firstChild.offsetWidth+16,max=el.scrollWidth-el.clientWidth
  const left=d>0&&el.scrollLeft>=max-5?0:d<0&&el.scrollLeft<=5?max:el.scrollLeft+d*step
  el.scrollTo({left,behavior:'smooth'})}
 useEffect(()=>{if(pause||!items.length||matchMedia('(prefers-reduced-motion: reduce)').matches)return
  if(autoPlaySequence){let videoTimer,advanceTimer;const cycle=()=>{setVideoActive(false);videoTimer=setTimeout(()=>setVideoActive(true),2000);advanceTimer=setTimeout(()=>{move(1);setActiveIndex(current=>(current+1)%items.length);cycle()},4000)};cycle();return()=>{clearTimeout(videoTimer);clearTimeout(advanceTimer);setVideoActive(false)}}
  const t=setInterval(()=>{if(![...ref.current.querySelectorAll('video')].some(v=>!v.paused)){move(1);setActiveIndex(current=>(current+1)%items.length)}},2000);return()=>clearInterval(t)},[pause,autoPlaySequence,items.length])
 return <div onMouseEnter={()=>setPause(true)} onMouseLeave={()=>setPause(false)} onTouchStart={()=>setPause(true)} onTouchEnd={()=>setPause(false)}>
  <div ref={ref} className="hide-scrollbar flex snap-x gap-4 overflow-x-auto pb-3">{items.map((x,i)=><div key={i} className={`shrink-0 snap-start ${basis}`}>{render(x,i,{active:i===activeIndex,videoActive:i===activeIndex&&videoActive})}</div>)}</div>
  <div className="mt-3 flex gap-3"><button className="field" onClick={()=>move(-1)}>Previous</button><button className="field" onClick={()=>move(1)}>Next</button></div></div>
}
