'use client';
import {GarmentVisual} from '@/components/product/GarmentVisual';
import {formatPrice} from '@/lib/currency';
import type {Currency,Product} from '@/types/domain';

/** Browse actual catalog entries; presentation is not a virtual try-on. */
export function ShowroomWardrobe({products,active,currency,onSelect}:{products:Product[];active:string;currency:Currency;onSelect:(index:number)=>void}){
 const activeIndex=Math.max(0,products.findIndex(p=>p.slug===active));
 const start=Math.max(0,Math.min(activeIndex-3,products.length-7));
 const windowed=products.slice(start,start+7);
 return <section className="showroom-wardrobe" aria-labelledby="wardrobe-heading">
  <div className="wardrobe-head"><div><span className="wardrobe-kicker">THE HAJAAR COLLECTION</span><h2 id="wardrobe-heading">The wardrobe</h2></div><span>{products.length} PIECES</span></div>
  <p>Choose a piece to explore</p>
  <div className="wardrobe-grid">{windowed.map((item,index)=><button type="button" key={item.slug} className="wardrobe-piece" aria-pressed={item.slug===active} onClick={()=>onSelect(start+index)}>
   <div className="wardrobe-image"><GarmentVisual product={item}/></div><span>{item.name}</span><small>{formatPrice(item.price,currency)}</small><b>{item.slug===active?'VIEWING':'VIEW PIECE ↗'}</b>
  </button>)}</div>
 </section>
}
