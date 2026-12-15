import {useState} from 'react'
import {useSearchParams} from 'react-router-dom'
import {Card,Title} from '../components'
import {products,categories} from '../data'
const Grid=({list})=><div className="catalog-grid grid grid-cols-2 gap-2 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">{list.map(p=><Card key={p.id} p={p}/>)}</div>
const ranges={'Any price':[0,1e9],'Under ₹5,000':[0,4999],'₹5,000–15,000':[5000,15000],'Above ₹15,000':[15001,1e9]}
export function Shop(){
 const [q]=useSearchParams()
 const blank={category:'',color:'',price:'Any price'}
 const [f,setF]=useState({...blank,category:q.get('category')||''}),[open,setOpen]=useState(false),[sort,setSort]=useState('new')
 const [min,max]=ranges[f.price]
 const list=products.filter(p=>(!f.category||p.category===f.category)&&(!f.color||p.color===f.color)&&p.price>=min&&p.price<=max)
  .sort((a,b)=>sort==='low'?a.price-b.price:sort==='high'?b.price-a.price:a.id-b.id)
 const select=(k,opts,all)=><select aria-label={k} className="field" value={f[k]} onChange={e=>setF({...f,[k]:e.target.value})}>{all&&<option value="">{all}</option>}{opts.map(o=><option key={o}>{o}</option>)}</select>
 return <section className="wrap py-12"><Title>Sarees</Title>
  <div className="mb-6 flex flex-wrap justify-between gap-3"><button className="btn-hero-outline btn-outline-compact" onClick={()=>setOpen(!open)} aria-expanded={open}>Filter</button>
   <label>Sort <select className="field" value={sort} onChange={e=>setSort(e.target.value)}><option value="new">Newest</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></label></div>
  {open&&<div className="mb-6 flex flex-wrap gap-3">{select('category',categories,'All categories')}{select('price',Object.keys(ranges))}{select('color',['Red','Green','Blue','Yellow','Pink'],'All colours')}<button className="underline" onClick={()=>setF(blank)}>Clear filters</button></div>}
  {list.length?<Grid list={list}/>:<p>No sarees match. Clear a filter to see more.</p>}</section>
}
export const BestSellers=()=><section className="wrap py-12"><Title>Best sellers</Title><Grid list={products.filter(p=>p.best)}/></section>
