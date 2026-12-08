'use client';
import {useEffect,useState} from 'react';
import Link from 'next/link';
import {useRouter} from 'next/navigation';
import type {CartLine} from '@/types/domain';
import {cartTotal} from '@/stores/shop';
import {formatPrice} from '@/lib/currency';
export default function CheckoutPreview(){
 const [lines,setLines]=useState<CartLine[]>([]);const [state,setState]=useState<'loading'|'mock'|'unavailable'>('loading');const router=useRouter();
 useEffect(()=>{fetch('/api/cart',{cache:'no-store'}).then(async r=>{const v=await r.json();if(r.ok&&v.meta?.mode==='mock'){setLines(v.data);setState('mock')}else setState('unavailable')}).catch(()=>setState('unavailable'))},[]);
 return <main className="checkout-preview"><Link href="/showroom">← BACK TO SHOWROOM</Link><section><span className="eyebrow">HAJAAR · COMMERCE PREVIEW</span><h1>Checkout simulation</h1><p>This is a demonstration only. No order is placed, no items are reserved, and no payment or shipping information is collected.</p>{state==='loading'?<p>Loading demo bag…</p>:state==='unavailable'?<p>Demo cart is unavailable in this environment.</p>:lines.length===0?<p>Your demo bag is empty.</p>:<><ul>{lines.map(line=><li key={line.key}><span>{line.product.name} · {line.size} × {line.quantity}</span><b>{formatPrice(line.product.price*line.quantity)}</b></li>)}</ul><div className="checkout-preview-total"><span>Demo subtotal</span><b>{formatPrice(cartTotal(lines))}</b></div><p>Prices and availability must be confirmed by HAJAAR. Shipping and payment are not configured.</p><button className="primary" onClick={()=>router.push('/checkout/success')}>COMPLETE SIMULATION ↗</button></>}</section></main>;
}
