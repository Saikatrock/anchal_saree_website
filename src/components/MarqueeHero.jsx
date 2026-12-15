import {Link} from 'react-router-dom'
import heroDesktop from '../hero-desktop.png'
import heroMobile from '../hero-mobile.png'

export default function MarqueeHero(){
 const cards=[
  'https://i.pinimg.com/736x/b8/69/bd/b869bdd2ed08a34ef55eef4df57b0ed0.jpg',
  'https://i.pinimg.com/736x/7a/01/5d/7a015dc64a4ba5812bab832c41fc7422.jpg',
  'https://i.pinimg.com/736x/0a/f8/dc/0af8dc4907ee37aceddc2b0bf3df2e82.jpg',
  'https://i.pinimg.com/1200x/2d/fe/f7/2dfef75f1c1fe0d9ec5e40dbaf3647e3.jpg',
  'https://i.pinimg.com/736x/ae/d3/3f/aed33f0a2e09109c5a38a9be21f3bf27.jpg'
 ]
 const loopCards=[...cards,...cards]
 return <section className="relative isolate flex min-h-[780px] items-start justify-center overflow-hidden px-4 pb-60 pt-32 text-center text-white sm:min-h-[820px] md:min-h-[860px] md:pb-64 md:pt-36">
  <picture className="absolute inset-0 -z-20 h-full w-full"><source media="(max-width: 767px)" srcSet={heroMobile}/><img src={heroDesktop} alt="Models showcasing richly woven sarees in a heritage palace" className="h-full w-full object-cover object-[center_28%]"/></picture>
  <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/55 via-black/30 to-black/65"/>
  <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center">
   <h1 className="max-w-4xl text-5xl leading-[1.05] text-white drop-shadow-lg sm:text-6xl md:text-7xl">Six yards,<br className="sm:hidden"/> <span className="curvy text-[#f0cf8d]">a story woven</span> for you</h1>
   <p className="mt-6 max-w-2xl text-lg leading-8 text-white drop-shadow-md sm:text-xl">Discover Banarasi, Kanjeevaram and handloom sarees chosen for the moments you’ll remember.</p>
   <Link to="/sarees" className="btn-hero-outline mt-8 px-9 py-4 text-lg">Explore sarees <span aria-hidden="true">↗</span></Link>
  </div>
  <div className="hero-card-window absolute inset-x-0 bottom-20 z-10 h-56 overflow-hidden sm:bottom-24 sm:h-64" aria-label="Saree collection highlights">
   <div className="hero-card-track flex h-full w-max">
    {[0,1].map(copy=><div className="hero-card-group flex h-full shrink-0 items-center gap-3 pr-3 sm:gap-5 sm:pr-5" key={copy} aria-hidden={copy===1||undefined}>
     {loopCards.map((image,i)=>{const cardIndex=i%cards.length,heights=['h-40 sm:h-52','h-48 sm:h-60','h-44 sm:h-56','h-48 sm:h-60','h-40 sm:h-52'];const widths=['w-32 sm:w-40','w-36 sm:w-44','w-[8.5rem] sm:w-[10.5rem]','w-36 sm:w-44','w-32 sm:w-40'];const turns=[-3,2,-1,3,-2];return <Link key={`${copy}-${i}`} to="/sarees" tabIndex={copy===1||i>=cards.length?-1:undefined} className={`hero-chain-card group relative ${heights[cardIndex]} ${widths[cardIndex]} shrink-0 overflow-hidden rounded-2xl border border-white/30 shadow-xl`} style={{transform:`rotate(${turns[cardIndex]}deg) translateY(${cardIndex%2?'-5px':'5px'})`}}>
      <img src={image} alt={copy===0&&i<cards.length?'Saree inspiration':''} loading="lazy" className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"/>
     </Link>})}
    </div>)}
   </div>
  </div>
 </section>
}
