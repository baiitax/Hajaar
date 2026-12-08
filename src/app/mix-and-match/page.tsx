'use client';
import {useEffect,useMemo,useRef,useState} from 'react';
import Link from 'next/link';
import {products as initialProducts} from '@/data/products';
import {GarmentVisual} from '@/components/product/GarmentVisual';
import {ProductReachOut} from '@/components/contact/ProductReachOut';
import {formatPrice} from '@/lib/currency';
import type {Product} from '@/types/domain';

/** A wardrobe board until genuine transparent fitting layers and fit data are supplied. */
export default function MixAndMatch(){
 const [catalog,setCatalog]=useState<Product[]>(initialProducts);
 const [category,setCategory]=useState('All');
 const [selected,setSelected]=useState<string[]>([]);
 const [sizes,setSizes]=useState<Record<string,string>>({});
 const [busy,setBusy]=useState(false);
 const [message,setMessage]=useState('');
 const [count,setCount]=useState(0);
 const lock=useRef(false);
 useEffect(()=>{fetch('/api/catalog').then(r=>r.json()).then(v=>{if(v.ok&&Array.isArray(v.data)&&v.data.length)setCatalog(v.data)}).catch(()=>{});fetch('/api/cart',{cache:'no-store'}).then(r=>r.json()).then(v=>{if(v.ok)setCount(v.data.reduce((n:number,l:{quantity:number})=>n+l.quantity,0))}).catch(()=>{})},[]);
 const list=useMemo(()=>catalog.filter(p=>p.gender==='women'&&(category==='All'||p.category===category)),[catalog,category]);
 const outfit=selected.map(slug=>catalog.find(p=>p.slug===slug)).filter((p):p is Product=>!!p);
 const toggle=(slug:string)=>setSelected(current=>current.includes(slug)?current.filter(x=>x!==slug):[...current,slug]);
 const addItem=(slug:string)=>{if(catalog.some(p=>p.slug===slug))setSelected(current=>current.includes(slug)?current:[...current,slug])};
 const addLook=async()=>{if(lock.current)return;if(!outfit.length){setMessage('Choose at least one piece for your edit.');return}const missing=outfit.find(p=>p.inventory!=='in_stock'||!sizes[p.slug]||!p.availableSizes.includes(sizes[p.slug]));if(missing){setMessage(`Choose an available size for ${missing.name}, or remove it.`);return}lock.current=true;setBusy(true);try{const r=await fetch('/api/cart',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({items:outfit.map(p=>({sku:p.sku,size:sizes[p.slug],quantity:1}))})});const v=await r.json();if(!r.ok)throw new Error(v.error?.message||'The demo bag is unavailable.');setCount(v.data.reduce((n:number,l:{quantity:number})=>n+l.quantity,0));setMessage('Added to the temporary demo bag. No order or stock reservation was created.')}catch(e){setMessage(e instanceof Error?e.message:'Unable to update the demo bag.')}finally{lock.current=false;setBusy(false)}};
 const text=`Hello HAJAAR Stylist, I would like advice on this edit: ${outfit.map(p=>`${p.name} (${sizes[p.slug]||'size to discuss'})`).join(', ')||'I would like styling advice.'}`;
 return <main className="mix-page">
  <div className="mix-announcement">HAJAAR · THE SAHARAN ATELIER · DISCOVER THE COLLECTION</div>
  <header className="mix-header"><Link href="/showroom" className="mix-logo">HAJAAR</Link><nav aria-label="Main navigation"><Link href="/showroom">SHOWROOM</Link><Link href="/lookbook">LOOKBOOK</Link><Link href="/rail">THE RAIL</Link><Link href="/mix-and-match" aria-current="page">MIX &amp; MATCH</Link><Link href="/bespoke">BESPOKE</Link></nav><Link href="/showroom" aria-label={`Return to showroom to view demo bag, ${count} pieces`}>DEMO BAG ({count}) ↗</Link></header>
  <div className="mix-subbar">THE HAJAAR ATELIER <span> / </span> MIX &amp; MATCH WARDROBE <span> · </span> STYLING BOARD</div>
  <div className="mix-layout">
   <section className="mix-wardrobe" aria-labelledby="wardrobe-title"><p className="mix-eyebrow">THE COLLECTION</p><h1 id="wardrobe-title">Your wardrobe.</h1><p>Choose or drag pieces onto your edit.</p><div className="mix-filters" role="group" aria-label="Filter wardrobe">{['All','Kaftan','Bubu','Dress','Sets','Jumpsuit','Accessory'].map(c=><button key={c} aria-pressed={category===c} onClick={()=>setCategory(c)}>{c}</button>)}</div><div className="mix-products">{list.map(p=><button key={p.slug} type="button" draggable onDragStart={e=>e.dataTransfer.setData('text/plain',p.slug)} aria-pressed={selected.includes(p.slug)} onClick={()=>toggle(p.slug)} className="mix-product"><div><GarmentVisual product={p}/></div><span>{p.name}</span><small>{formatPrice(p.price)}</small><b>{selected.includes(p.slug)?'✓ IN EDIT':'+ ADD TO EDIT'}</b></button>)}</div>{!list.length&&<p>No pieces are currently available in this category.</p>}</section>
   <section className="mix-canvas" aria-label="Your styling board" onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();addItem(e.dataTransfer.getData('text/plain'))}}><div className="mix-canvas-top"><span>THE SAHARAN ATELIER</span><span>YOUR EDIT · {String(outfit.length).padStart(2,'0')} PIECES</span></div><div className="mix-board-heading"><p className="mix-eyebrow">A PERSONAL POINT OF VIEW</p><h2>Make it<br/><i>your own.</i></h2><p>Gather the pieces that speak to you.</p></div><div className="mix-board">{outfit.length?outfit.map(p=><div className="mix-board-piece" key={p.slug}><GarmentVisual product={p}/><span>{p.name}</span><button onClick={()=>toggle(p.slug)} aria-label={`Remove ${p.name} from edit`}>×</button></div>):<div className="mix-empty"><span>✦</span><p>Drag or tap a piece to begin your edit.</p></div>}</div><p className="mix-disclaimer">STYLING BOARD · Product photographs are shown as separate pieces. Virtual fitting is not yet available.</p></section>
   <aside className="mix-summary"><p className="mix-eyebrow">YOUR PERSONAL EDIT</p><h2>Outfit summary.</h2><p>A considered collection, chosen by you.</p>{outfit.map(p=><div className="mix-summary-line" key={p.slug}><div><strong>{p.name}</strong><span>{formatPrice(p.price)}</span></div><button aria-label={`Remove ${p.name}`} onClick={()=>toggle(p.slug)}>×</button><label>Size <select value={sizes[p.slug]||''} onChange={e=>setSizes({...sizes,[p.slug]:e.target.value})}><option value="">Choose a size</option>{p.availableSizes.map(size=><option key={size}>{size}</option>)}</select></label>{p.inventory!=='in_stock'&&<small>Currently unavailable</small>}<ProductReachOut product={p} size={sizes[p.slug]}/></div>)}<div className="mix-total"><span>COMBINED TOTAL</span><strong>{formatPrice(outfit.reduce((n,p)=>n+p.price,0))}</strong></div><button className="primary mix-submit" disabled={busy||!outfit.length} onClick={addLook}>{busy?'ADDING…':'ADD EDIT TO DEMO BAG'} ↗</button><Link href="/bespoke" className="mix-outline">BOOK A BESPOKE CONSULTATION ↗</Link><a href={`https://wa.me/2349076666283?text=${encodeURIComponent(text)}`} target="_blank" rel="noreferrer" className="mix-concierge">CONSULT A STYLIST ON WHATSAPP ↗</a><p className="mix-notice" role="status">{message||'Demo bag only · no payment or reservation.'}</p></aside>
  </div>
 </main>
}
