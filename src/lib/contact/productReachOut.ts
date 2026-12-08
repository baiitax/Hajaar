import type {Product} from '@/types/domain';
/** Links identify the existing catalog item, not an assurance of stock or pricing. */
export function productInquiry(product:Product,size?:string){
 return `Hello HAJAAR Stylist,\n\nI came across ${product.name} and would love to learn more about it. Could you please help me with availability, sizing and styling?\n\nPiece: ${product.name}\nSKU: ${product.sku}\nSize: ${size||'I would appreciate guidance'}\nProduct: ${product.permalink}\nPhoto: ${product.image}\n\nThank you!`;
}
export function productWhatsApp(product:Product,size?:string){return `https://wa.me/2349076666283?text=${encodeURIComponent(productInquiry(product,size))}`}
export const INSTAGRAM_PROFILE='https://www.instagram.com/hajaarng?dmpr=ZTB0M3h4anQ3ZmRj';
