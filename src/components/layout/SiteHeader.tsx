'use client';
import {ChevronDown,Heart,Menu,Search,ShoppingBag} from 'lucide-react';
import type {Currency,Gender} from '@/types/domain';
type Scene='showroom'|'lookbook'|'rail'|'men';
type Props={stylistUrl?:string;scene:string;gender:Gender;currency:Currency;wishlistCount:number;cartCount:number;onNavigate:(scene:Scene,slug?:string,variant?:string)=>void;onCurrency:(currency:Currency)=>void;onSearch:()=>void;onBag:()=>void;onToggleMenu:()=>void;mobileOpen:boolean};
export function SiteHeader(p:Props){
 const editorial=p.scene==='lookbook';
 return <><header className={`header ${editorial?'header-editorial':''}`}>
  <button className="icon-btn mobile-only" aria-label="Open navigation" aria-expanded={p.mobileOpen} onClick={p.onToggleMenu}><Menu/></button>
  <a className="wordmark" href="/showroom">HAJAAR</a>
  <nav className={p.mobileOpen?'nav open':'nav'} aria-label="Main navigation">
   {editorial?<><button onClick={()=>p.onNavigate('showroom')}>WOMEN</button><button onClick={()=>p.onNavigate('men')}>HAJAAR MEN</button><button onClick={()=>p.onNavigate('lookbook')}>COLLECTIONS</button><button onClick={()=>p.onNavigate('showroom')}>ATELIER</button><button onClick={()=>p.onNavigate('lookbook')}>HAJAAR WORLD</button></>:<><button className={p.scene==='showroom'||p.scene==='men'?'active':''} onClick={()=>p.onNavigate('showroom')}>SHOWROOM</button><button className={p.scene==='lookbook'?'active':''} onClick={()=>p.onNavigate('lookbook')}>LOOKBOOK</button><button className={p.scene==='rail'?'active':''} onClick={()=>p.onNavigate('rail')}>THE RAIL</button><button className={p.gender==='men'?'active':''} onClick={()=>p.onNavigate('men')}>HAJAAR MEN</button><a href="/mix-and-match">MIX &amp; MATCH</a></>}
  </nav>
  <div className="header-actions">{p.stylistUrl&&<a className="header-concierge" href={p.stylistUrl} target="_blank" rel="noreferrer">STYLIST ↗</a>}<button className="icon-btn" aria-label="Search" onClick={p.onSearch}><Search size={18}/></button><label className="currency"><span className="sr-only">Currency</span><select value={p.currency} onChange={e=>p.onCurrency(e.target.value as Currency)} aria-label="Display currency"><option value="NGN">NGN ₦</option><option value="USD">USD $</option><option value="GBP">GBP £</option><option value="EUR">EUR €</option></select><ChevronDown size={12}/></label><span className="wishlist-head" aria-label={`${p.wishlistCount} wishlist items`}><Heart size={17}/><small>{p.wishlistCount}</small></span><button className="bag-trigger" onClick={p.onBag} aria-label={`Open demo bag, ${p.cartCount} items`}><ShoppingBag size={17}/><span>BAG ({p.cartCount})</span></button></div>
 </header>
 <div className="subnav">{editorial?<><button onClick={()=>p.onNavigate('showroom')}>SHOWROOM</button><button className="section-active" onClick={()=>p.onNavigate('lookbook')}>LOOKBOOK · ACTIVE</button><button onClick={()=>p.onNavigate('rail')}>THE RAIL</button><span className="sub-spacer"/><span>THE HAJAAR JOURNAL</span></>:<><span>THE SAHARAN ATELIER</span><span className="sub-dot"/><span>DISCOVER THE COLLECTION</span><span className="sub-spacer"/><button onClick={()=>p.onNavigate('showroom')}>SPATIAL VIEW <span>✦</span></button><a className="classic-grid-link" href="/catalog">CLASSIC GRID VIEW</a></>}</div></>
}
