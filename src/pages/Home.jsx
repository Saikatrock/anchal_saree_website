import {Link} from 'react-router-dom'
import {Art,Title,Card,Slider} from '../components'
import {products,categories,collections,reviews,BRAND} from '../data'
import GalleryPreview from '../components/GalleryPreview'
import MarqueeHero from '../components/MarqueeHero'
import festiveDesktop from '../festive-edit-desktop.webp'
import festiveMobile from '../festive-edit-mobile.webp'
import bridalDesktop from '../bridal-edit-desktop.webp'
import bridalMobile from '../bridal-edit-mobile.png'
import aboutPalaceSaree from '../about-palace-saree.png'
const categoryImages=[
 'https://i.pinimg.com/736x/e9/42/d7/e942d7eb8271b9a944f371a8da6082ce.jpg',
 'https://i.pinimg.com/736x/d2/e4/01/d2e401968b60d60150d053c3a7ea8657.jpg',
 'https://i.pinimg.com/736x/f1/77/12/f17712efaea7bceb17a2762ec772558b.jpg',
 'https://img.theloom.in/live/media/catalog/product/cache/101a419f04e4161b4f9f2458eaa9a195/i/m/img_1835e68816_2_.jpg',
 'https://i.pinimg.com/736x/30/26/e7/3026e742097d4f51821ecf2a85a42cdd.jpg',
 'https://i.pinimg.com/736x/b6/b4/02/b6b402d1882920962c32e79b1d7f0017.jpg',
 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjoWUV_5vtQqojaXCz6wqyuFPp8P9byj31VGtGaGpyEw&s=10',
 'https://gehen.in/cdn/shop/files/repeat_77a34d09-b20d-4be0-8863-c751495c6433.png?v=1781698088&width=2048'
]
const collectionImages=[
 'https://media.samyakk.in/pub/media/catalog/product/g/o/gold-zardosi-embroidered-kanchipuram-tissue-designer-saree-with-unstitched-contrast-blouse-sr27842-a.jpg',
 'https://images.cbazaar.com/images/maroon-satin-silk-embroidered-sequins-saree-sasaca6468-u.jpg',
 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSP2-59ZoLK2CE90FGoynPFleC6UvsRAWhzJkD2vr4IRtj3hJFwnjEyIIU&s=10',
 'https://static.wixstatic.com/media/faf1ba_94ee074915bc4a1193a122feb2ebd299~mv2.jpeg/v1/fill/w_533,h_800,al_c,q_85,enc_avif,quality_auto/faf1ba_94ee074915bc4a1193a122feb2ebd299~mv2.jpeg',
 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtINcY4C-p7ZKDBpDzTiizKjuwAlG4LzMh1kgN2fjnyA&s=10',
 'https://indianglamour.in/cdn/shop/files/wine_party_wear_soft_net_saree_6.jpg?v=1773660431'
]
const Banner=({title,color,subtitle,cta='Shop sarees',eyebrow,imageDesktop,imageMobile,alt})=>{const hasImage=Boolean(imageDesktop);return <section className={`${color} ${hasImage?'my-20 min-h-[640px] md:min-h-[720px]':'my-20 py-16'} relative isolate flex items-end overflow-hidden text-white`}>
 {hasImage&&<><picture className="absolute inset-0 -z-20"><source media="(max-width: 767px)" srcSet={imageMobile}/><img src={imageDesktop} alt={alt||''} className="h-full w-full object-cover object-[center_28%]"/></picture><div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/35 to-black/10"/></>}
 <div className={`wrap w-full ${hasImage?'pb-12 pt-32 text-center md:pb-16 md:text-left':'py-16 text-center'}`}>
  {eyebrow&&<p className="eyebrow mb-4 !text-[#e3c88f]">{eyebrow}</p>}
  <h2 className={`mb-5 max-w-3xl text-4xl leading-tight text-white md:text-6xl ${hasImage?'mx-auto md:mx-0':''}`}>{title}</h2>
  {subtitle&&<p className={`curvy mb-8 max-w-xl text-lg leading-snug text-white/90 md:text-2xl ${hasImage?'mx-auto md:mx-0':''}`}>{subtitle}</p>}
  <Link to="/sarees" className={`${hasImage?'btn-hero-outline':'btn'} px-8 py-3.5`}>{cta} <span aria-hidden="true">↗</span></Link>
 </div></section>}
export default function Home(){return <>
 <MarqueeHero/>
 <section className="wrap mt-12"><Title>Shop by category</Title><div className="grid grid-cols-2 gap-4 md:grid-cols-3">
  {categories.map((c,i)=><Link key={c} to={`/sarees?category=${c}`} className="store-card group p-2 transition hover:-translate-y-1"><div className="aspect-square overflow-hidden rounded-lg"><img src={categoryImages[i]} alt={`${c} saree`} loading="lazy" className={`h-full w-full transition duration-500 group-hover:scale-[1.02] ${i===3?'bg-[#f2ece5] object-contain p-2':'object-cover object-top'}`}/></div><h3 className="px-2 pb-2 pt-3 text-center text-xl">{c}</h3></Link>)}</div></section>
 <Banner color="bg-sindoor" imageDesktop={festiveDesktop} imageMobile={festiveMobile} alt="Models wearing richly woven festive sarees in a palace" eyebrow="The celebration collection" title="Make a grand entrance." subtitle="A little more shimmer. A lot more celebration. Discover sarees made for your brightest moments." cta="Shop the festive edit"/>
 <section className="wrap"><Title to="/sarees">New arrivals</Title><Slider items={products.filter(p=>p.isNew)} autoPlaySequence render={(p,i,state)=><Card p={p} autoPlay={state.active&&state.videoActive}/>} /></section>
 <section className="wrap mt-20 grid items-center gap-10 md:grid-cols-2 md:gap-14"><div><Title>About us</Title><div className="mb-6 space-y-3 text-body">
  <p>{BRAND} celebrates the beauty and artistry woven into every saree.</p>
  <p>Our collection brings together timeless weaves and thoughtful details.</p>
  <p>From rich borders to delicate motifs, every drape has a character of its own.</p>
  <p>We choose sarees that feel special for celebrations and meaningful everyday moments.</p>
  <p>Colour, texture and craftsmanship guide the pieces we bring together.</p>
  <p>We believe a saree is more than an outfit; it carries memories, culture and personal style.</p>
  <p>Our goal is to make discovering a saree feel warm, simple and inspiring.</p>
  <p>Explore the collection and find a drape that feels unmistakably yours.</p>
 </div><Link to="/about" className="btn-hero-outline px-8 py-3.5">Read our story</Link></div><Art img={aboutPalaceSaree} i={1} label="A model wearing a green and gold saree in a palace interior" className="aspect-[4/3] w-full rounded-2xl object-center"/></section>
 <Banner color="bg-sindoor" imageDesktop={bridalDesktop} imageMobile={bridalMobile} alt="Bridal saree collection styled in a palace" eyebrow="The bridal edit" title="A love story, woven in Banarasi." subtitle="Meet the heirloom drapes made for your once-in-a-lifetime moments." cta="Explore bridal sarees"/>
 <section className="wrap"><Title to="/best-sellers">Best selling</Title><div className="catalog-grid grid grid-cols-2 gap-2 sm:gap-4 lg:grid-cols-4">{products.filter(p=>p.best).slice(0,4).map(p=><Card key={p.id} p={p}/>)}</div></section>
 <section className="wrap mt-20"><Title to="/sarees">Top collections</Title><Slider items={collections.map((c,i)=>({...c,img:collectionImages[i]}))} render={(c,i)=><article className="store-card p-2"><Art img={c.img} i={i+1} label={c.name} className="aspect-square rounded-lg"/><h3 className="px-2 pb-2 pt-3 text-xl">{c.name}</h3></article>}/></section>
 <GalleryPreview/>
 <section className="wrap mt-20"><Title>Google reviews</Title><Slider items={reviews} basis="basis-full md:basis-[32%]" render={r=><blockquote className="store-card h-full border-t-4 border-zari p-6"><p className="text-zari" aria-label="5 stars">★★★★★</p><p className="my-3">{r.text}</p><cite>{r.name}</cite></blockquote>}/></section>
</>}
