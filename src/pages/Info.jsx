import {useRef,useState} from 'react'
import {useSearchParams,Link} from 'react-router-dom'
import {Art,Title} from '../components'
import {products,wa,PHONE,BRAND,STORE} from '../data'
import DepotOrderButton from '../DepotOrderButton'
import aboutPalaceSaree from '../about-palace-saree.png'
export const About=()=><section className="wrap grid items-center gap-10 py-12 md:grid-cols-2 md:gap-14"><div><Title>About us</Title><div className="space-y-3 text-body">
 <p>{BRAND} celebrates the beauty and artistry woven into every saree.</p>
 <p>Our collection brings together timeless weaves and thoughtful details.</p>
 <p>From rich borders to delicate motifs, every drape has a character of its own.</p>
 <p>We choose sarees that feel special for celebrations and meaningful everyday moments.</p>
 <p>Colour, texture and craftsmanship guide the pieces we bring together.</p>
 <p>We believe a saree is more than an outfit; it carries memories, culture and personal style.</p>
 <p>Our goal is to make discovering a saree feel warm, simple and inspiring.</p>
 <p>Explore the collection and find a drape that feels unmistakably yours.</p>
 </div></div><Art img={aboutPalaceSaree} i={1} label="A model wearing a green and gold saree in a palace interior" className="aspect-[4/3] w-full rounded-2xl object-center"/></section>
export const Gallery=()=><section className="wrap py-12"><Title>Gallery</Title><div className="grid grid-cols-2 gap-4 md:grid-cols-3">{Array.from({length:9},(_,i)=>{const p=products[i%products.length],media=p.variants?.[p.color];return <article key={i} className="store-card p-2"><div className="overflow-hidden rounded-lg">{media&&(media.img||media.video)?<Art img={media.img} video={media.video} i={i} label={p.name} className={i%2?'aspect-square':'aspect-[3/4]'}/>:<div className={`flex ${i%2?'aspect-square':'aspect-[3/4]'} items-center justify-center bg-black/20 p-3 text-center text-sm text-white/70`}>Currently not available</div>}</div><div className="px-2 pb-2 pt-3"><h3 className="text-lg">{p.name}</h3><p className="mb-3 font-semibold text-sindoor">₹{p.price.toLocaleString('en-IN')}</p><Link className="btn-hero-outline btn-outline-compact block text-center" to={`/order?item=${p.id}`}>Order this saree</Link></div></article>})}</div></section>
export const Contact=()=><section className="wrap py-12"><Title>Contact us</Title><p>{STORE.address}</p><p>{STORE.hours}</p><p className="mb-6">Phone: +{PHONE}</p><a className="btn-hero-outline" href={wa('Hello, I have a question')} target="_blank" rel="noreferrer">Chat on WhatsApp</a></section>
export function Order(){
 const [q]=useSearchParams()
 const formRef=useRef(null)
 const initialItem=products.find(p=>p.id===Number(q.get('item')))||products[0]
 const [f,set]=useState({item:String(initialItem.id),color:q.get('color')||initialItem.color,qty:1,name:'',address:''})
 const selectedProduct=products.find(p=>p.id===Number(f.item))||products[0]
 const selectedMedia=selectedProduct.variants?.[f.color]
 const bind=k=>({value:f[k],required:true,className:'field w-full',onChange:e=>set({...f,[k]:e.target.value})})
 const send=e=>{e.preventDefault();const p=products.find(p=>p.id===+f.item)||products[0]
  window.open(wa(`New order\n${p.name} (#${p.id})\nColor: ${f.color}\nQty: ${f.qty}\nTotal: ₹${p.price*f.qty}\nName: ${f.name}\nAddress: ${f.address}`),'_blank')}
 return <section className="wrap max-w-xl py-12"><Title>Place your order</Title><form ref={formRef} onSubmit={send} className="space-y-4">
  <label className="block">Saree<select {...bind('item')} onChange={e=>{const next=products.find(p=>p.id===Number(e.target.value));set({...f,item:e.target.value,color:next?.color||''})}}>{products.map(p=><option key={p.id} value={p.id}>{p.name} – ₹{p.price}</option>)}</select></label>
  <label className="block">Color<select className="field w-full" value={f.color} onChange={e=>set({...f,color:e.target.value})}>{(selectedProduct.availableColors||[selectedProduct.color]).map(color=><option key={color} value={color}>{color}</option>)}</select></label>
  <div className="overflow-hidden rounded-xl">{selectedMedia&&(selectedMedia.img||selectedMedia.video)?<Art img={selectedMedia.img} video={selectedMedia.video} i={selectedProduct.id} label={`${f.color} ${selectedProduct.name}`} className="aspect-[4/3]"/>:<div className="flex aspect-[4/3] items-center justify-center bg-black/20 p-4 text-center text-white/70">Currently not available</div>}</div>
  <label className="block">Quantity<input type="number" min="1" {...bind('qty')}/></label>
  <label className="block">Your name<input {...bind('name')}/></label>
  <label className="block">Delivery address<textarea {...bind('address')}/></label>
  <div className="pt-2"><DepotOrderButton label="Order on WhatsApp" doneLabel="Order Placed" doneMessage="Your order details are ready in WhatsApp. Send the message there to complete your order." onOrder={()=>formRef.current?.requestSubmit()}/></div></form></section>
}
