import {useEffect,useState} from 'react'
import {Routes,Route,NavLink,Link,useLocation,useNavigate,Navigate} from 'react-router-dom'
import {BRAND,wa,PHONE,STORE,categories} from './data'
import Home from './pages/Home'
import {Shop,BestSellers} from './pages/Shop'
import {About,Gallery,Contact,Order} from './pages/Info'
import {Account,Admin,Wishlist} from './pages/Account'
import {StoreContext} from './components'
const brandLogo='/Aanchal%20Sarees%20Boutique%20Logo%20(1)%20(1).png'
const links=[['/','Home'],['/about','About'],['/sarees','Sarees'],['/best-sellers','Best Sellers'],['/gallery','Gallery'],['/contact','Contact'],['/order','Order']]
function RequireAccount({authenticated,children}){const location=useLocation();return authenticated?children:<Navigate to="/account" replace state={{from:location}}/>}
export default function App(){
 const [open,setOpen]=useState(false),location=useLocation(),{pathname,search}=location
 const [pageLoading,setPageLoading]=useState(true)
 const navigate=useNavigate()
 const [authenticated,setAuthenticated]=useState(()=>Boolean(localStorage.getItem('saree-token')))
 const [wishlist,setWishlist]=useState(()=>{try{return JSON.parse(localStorage.getItem('saree-wishlist')||'[]')}catch{return []}})
 const toggleWishlist=id=>setWishlist(current=>{const next=current.includes(id)?current.filter(x=>x!==id):[...current,id];localStorage.setItem('saree-wishlist',JSON.stringify(next));return next})
 useEffect(()=>{const sync=()=>setAuthenticated(Boolean(localStorage.getItem('saree-token')));window.addEventListener('saree-auth-changed',sync);return()=>window.removeEventListener('saree-auth-changed',sync)},[])
 const guardedToggle=id=>{if(!authenticated){navigate('/account',{state:{from:location}});return}toggleWishlist(id)}
 useEffect(()=>{window.scrollTo(0,0);setOpen(false)},[pathname,search])
 useEffect(()=>{setPageLoading(true);const timer=window.setTimeout(()=>setPageLoading(false),350);return()=>window.clearTimeout(timer)},[pathname,search])
 useEffect(()=>{if(!open)return;const close=e=>e.key==='Escape'&&setOpen(false);document.body.style.overflow='hidden';window.addEventListener('keydown',close);return()=>{document.body.style.overflow='';window.removeEventListener('keydown',close)}},[open])
 return <StoreContext.Provider value={{wishlist,toggleWishlist:guardedToggle,authenticated}}><>
 
  <header className={`${pathname==='/'?'absolute':'relative'} inset-x-0 top-0 z-50 border-0 bg-transparent shadow-none`}><div className="wrap flex items-center justify-between gap-x-6 py-3">
   <NavLink to="/" className="shrink-0" aria-label={`${BRAND} home`}><img src={brandLogo} alt={BRAND} className="h-12 w-24 object-contain sm:h-14 sm:w-28"/></NavLink>
   <button className="rounded-md border border-ink/15 px-3 py-2 text-sm lg:hidden" onClick={()=>setOpen(!open)} aria-expanded={open} aria-controls="primary-navigation">{open?'Close':'Menu'}</button>
   <nav id="primary-navigation" aria-label="Main navigation" className={`${open?'visible translate-x-0':'invisible translate-x-full'} fixed right-0 top-0 z-50 flex h-[100dvh] w-[min(86vw,360px)] flex-col gap-2 overflow-y-auto border-l border-white/10 bg-[#070b09] px-6 pb-8 pt-24 shadow-2xl transition-transform duration-300 ease-in-out lg:visible lg:static lg:z-auto lg:h-auto lg:w-auto lg:translate-x-0 lg:flex-1 lg:flex-row lg:flex-wrap lg:items-center lg:justify-end lg:gap-x-3 lg:gap-y-2 lg:overflow-visible lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none xl:gap-x-4`}>
    <button type="button" className="absolute right-5 top-5 border border-white/20 px-4 py-2 text-sm text-white lg:hidden" onClick={()=>setOpen(false)} aria-label="Close navigation menu">Close <span aria-hidden="true">×</span></button>
    {links.map(([to,l])=><NavLink key={to} to={to} className={({isActive})=>`rounded-md px-2 py-2 text-sm whitespace-nowrap hover:text-sindoor ${isActive?'text-sindoor font-bold':''}`}>{l}</NavLink>)}
    <NavLink to="/wishlist" className="icon-btn whitespace-nowrap">♡ Wishlist <span className="rounded-full bg-sindoor px-2 text-white">{wishlist.length}</span></NavLink>
    <NavLink to="/account" className="icon-btn whitespace-nowrap">{authenticated?'My account':'Sign in'}</NavLink>
   </nav></div></header>
  {open&&<button type="button" className="menu-backdrop fixed inset-0 z-40 cursor-default border-0 bg-black/70 opacity-100 transition-opacity lg:hidden" onClick={()=>setOpen(false)} aria-label="Close menu backdrop"/>}
  <main><Routes>
   <Route path="/" element={<Home/>}/><Route path="/sarees" element={<Shop key={search}/>}/><Route path="/best-sellers" element={<BestSellers/>}/>
   <Route path="/about" element={<About/>}/><Route path="/gallery" element={<Gallery/>}/><Route path="/contact" element={<Contact/>}/><Route path="/order" element={<RequireAccount authenticated={authenticated}><Order/></RequireAccount>}/>
   <Route path="/wishlist" element={<RequireAccount authenticated={authenticated}><Wishlist/></RequireAccount>}/><Route path="/account" element={<Account/>}/><Route path="/admin" element={<Admin/>}/>
  </Routes></main>
  {pageLoading&&<div className="fixed inset-0 z-[100] grid place-items-center bg-ivory/90 backdrop-blur-sm" role="status" aria-live="polite" aria-label="Loading page"><div className="flex flex-col items-center gap-4"><span className="size-12 animate-spin rounded-full border-4 border-sindoor/20 border-t-sindoor" aria-hidden="true"/><span className="text-sm font-semibold tracking-wide text-ink">Loading…</span></div></div>}
  <a href={wa('Hello, I want to know about your sarees')} target="_blank" rel="noreferrer" className="wa-gradient fixed bottom-4 right-4 z-40 px-5 py-3 font-bold text-white">WhatsApp</a>
  <footer className="mt-20 bg-ink pb-20 text-ivory">
   <div className="wrap grid gap-10 pt-12 md:grid-cols-4">
    <div><img src={brandLogo} alt={BRAND} className="mb-4 h-16 w-32 object-contain"/><p className="mt-3 text-ivory/80">Handwoven sarees, ordered on WhatsApp.</p></div>
    <nav aria-label="Footer pages"><h3 className="mb-3 text-xl">Pages</h3>{links.map(([to,l])=><NavLink key={to} to={to} className="block py-1 hover:text-zari">{l}</NavLink>)}</nav>
    <div><h3 className="mb-3 text-xl">Shop by category</h3>{categories.map(c=><Link key={c} to={`/sarees?category=${c}`} className="block py-1 hover:text-zari">{c}</Link>)}</div>
    <address className="not-italic leading-8"><h3 className="mb-3 text-xl">Visit us</h3><p>{STORE.address}</p><p>{STORE.hours}</p>
     <a className="block hover:text-zari" href={`tel:+${PHONE}`}>+{PHONE}</a><a className="block hover:text-zari" href={`mailto:${STORE.email}`}>{STORE.email}</a>
     <a className="mr-4 underline" href={STORE.instagram} target="_blank" rel="noreferrer">Instagram</a><a className="underline" href={STORE.facebook} target="_blank" rel="noreferrer">Facebook</a></address>
   </div><p className="wrap mt-10 text-sm text-ivory/60">© {new Date().getFullYear()} {BRAND}. All rights reserved.</p></footer>
 </></StoreContext.Provider>
}
