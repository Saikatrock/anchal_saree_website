import {useEffect,useState} from 'react'
import {Link} from 'react-router-dom'
import {products} from '../data'
import {Art} from '../components'

const preview=products.filter(product=>product.category!=='Tussar').slice(0,6).map((product,index)=>({
 product,index,img:product.img,title:product.name,
 description:`${product.category} weave · ₹${product.price.toLocaleString('en-IN')}`,
 span:['md:col-span-1 md:row-span-2','md:col-span-2 md:row-span-2','md:col-span-1 md:row-span-2','md:col-span-2 md:row-span-2','md:col-span-1 md:row-span-2','md:col-span-1 md:row-span-2'][index]
}))

export default function GalleryPreview(){
 const [selected,setSelected]=useState(null)
 useEffect(()=>{if(!selected)return;const close=e=>e.key==='Escape'&&setSelected(null);window.addEventListener('keydown',close);return()=>window.removeEventListener('keydown',close)},[selected])
 return <section className="wrap mt-20" aria-labelledby="gallery-preview-title">
  <div className="mb-8 flex flex-wrap items-end justify-between gap-4"><div><p className="mb-2 text-xs font-bold uppercase tracking-[.2em] text-zari">From the collection</p><h2 id="gallery-preview-title" className="text-3xl md:text-5xl">A closer look</h2><p className="mt-3 max-w-xl text-ink/70">Explore the colours, textures and details behind our handpicked sarees.</p></div><Link className="mask-btn" to="/gallery">View full gallery <span aria-hidden="true">↗</span></Link></div>
  <div className="grid auto-rows-[115px] grid-cols-2 gap-3 sm:auto-rows-[145px] md:grid-cols-4 md:gap-4">
   {preview.map(({product,index,img,title,description,span})=><button key={product.id} type="button" onClick={()=>setSelected(index)} className={`store-card group relative text-left ${span} ${index===1?'col-span-2':''}`} aria-label={`Preview ${title}`}>
    <Art img={img} i={index} label={title} className="absolute inset-0 h-full w-full object-[center_65%] transition duration-500 group-hover:scale-105"/>
    <span className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent"/><span className="absolute inset-x-0 bottom-0 p-2 text-white sm:p-5"><span className="block font-display text-xs leading-tight sm:text-xl">{title}</span><span className="mt-1 block text-[9px] leading-tight text-white/80 sm:text-sm">{description}</span></span>
   </button>)}
  </div>
  {selected!==null&&<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4" role="dialog" aria-modal="true" aria-label="Gallery preview" onMouseDown={e=>e.target===e.currentTarget&&setSelected(null)}>
   <div className="relative w-full max-w-4xl rounded-2xl bg-ivory p-3 shadow-2xl sm:p-5"><button type="button" onClick={()=>setSelected(null)} className="absolute right-5 top-5 z-10 grid size-10 place-items-center rounded-full bg-white text-xl shadow" aria-label="Close gallery preview">×</button><div className="mx-auto max-h-[70vh] max-w-3xl overflow-hidden rounded-xl"><Art img={preview[selected].img} i={selected} label={preview[selected].product.name} className="aspect-[4/3] max-h-[70vh] w-full object-[center_65%]"/></div><div className="flex flex-wrap items-center justify-between gap-3 px-2 pt-4"><div><h3 className="text-xl">{preview[selected].product.name}</h3><p className="text-sm text-ink/70">{preview[selected].product.category} · ₹{preview[selected].product.price.toLocaleString('en-IN')}</p></div><div className="flex gap-2"><button className="field" onClick={()=>setSelected((selected+preview.length-1)%preview.length)} aria-label="Previous item">←</button><button className="field" onClick={()=>setSelected((selected+1)%preview.length)} aria-label="Next item">→</button><Link className="btn" to={`/order?item=${preview[selected].product.id}`} onClick={()=>setSelected(null)}>Order</Link></div></div></div>
  </div>}
 </section>
}
