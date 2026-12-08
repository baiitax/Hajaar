'use client';
import {useState} from 'react';
import type {Product} from '@/types/domain';
import {INSTAGRAM_PROFILE,productInquiry,productWhatsApp} from '@/lib/contact/productReachOut';

/** WhatsApp URLs carry text only; native photo sharing is an optional separate action. */
export function ProductReachOut({product,size}:{product:Product;size?:string}){
 const [status,setStatus]=useState('');const message=productInquiry(product,size);
 async function copy(){try{await navigator.clipboard.writeText(message);setStatus('Message copied. Open Instagram and paste it into a DM.')}catch{setStatus('Copy the message from the text box, then paste it into Instagram.')}}
 async function sharePhoto(){try{if(!navigator.share||!navigator.canShare)throw new Error('unsupported');const response=await fetch(product.image,{mode:'cors'});if(!response.ok)throw new Error('image unavailable');const blob=await response.blob();if(!blob.type.startsWith('image/'))throw new Error('not an image');const file=new File([blob],`${product.slug}.${blob.type==='image/png'?'png':'jpg'}`,{type:blob.type});if(!navigator.canShare({files:[file]}))throw new Error('unsupported');await navigator.share({files:[file],title:product.name,text:message});setStatus('Photo sharing opened. Choose WhatsApp or another available app.')}catch(e){if(e instanceof Error&&e.name==='AbortError')return;setStatus('Photo sharing is unavailable here. Use the photo link in the message or attach the photo manually.')}}
 return <details className="product-reachout"><summary>ASK ABOUT THIS PIECE</summary><div className="reachout-content"><p>Ask our stylist about {product.name}.</p><a href={productWhatsApp(product,size)} target="_blank" rel="noreferrer">WHATSAPP ↗</a><button type="button" onClick={copy}>COPY MESSAGE FOR INSTAGRAM</button><a href={INSTAGRAM_PROFILE} target="_blank" rel="noreferrer">OPEN INSTAGRAM ↗</a><button type="button" onClick={sharePhoto}>SHARE PRODUCT PHOTO</button><label>Message to copy<textarea readOnly value={message} onFocus={e=>e.currentTarget.select()}/></label><small>WhatsApp opens a prefilled message with photo and product links; it does not attach the photo. For Instagram, copy and paste the message into a DM. Photo sharing depends on your device and image access.</small><span role="status" aria-live="polite">{status}</span></div></details>;
}
