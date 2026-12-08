import type { Product } from '@/types/domain';
const women: Array<[string,string,Product['category'],string,number,string,string,string,string,string,string,string]> = [
 ['HALA Kaftan','hala-kaftan','Kaftan','ROTS II — Saharan Light',265000,'XS S M L XL','In stock','Handwoven cotton with a fluid, generous drape.','Hand-loomed','Natural indigo resist','Lagos, Nigeria','Limited edition · 1 of 35'],
 ['ASA-OBI Set','asa-obi-set','Sets','Rhythm of the Sun',320000,'XS S M L XL','In stock','A sculptural two-piece grounded in Akwete craft.','Akwete handloom','Indigo vat dye','Abia State, Nigeria','Limited edition · 1 of 25'],
 ['OYISI Dress','oyisi-dress','Dress','PULCHRITUDE',230000,'XS S M L','In stock','An easy silhouette shaped by thoughtful volume.','Hand-finished cotton','Plant-based dye','Lagos, Nigeria','Small batch'],
 ['EHI Set','ehi-set','Sets','EHI',280000,'XS S M L XL','In stock','A relaxed pairing with generous movement.','Hand-loomed cotton','Natural indigo','Abia State, Nigeria','Limited edition'],
 ['RHYTHM Bubu','rhythm-bubu','Bubu','Rhythm of the Sun',215000,'XS S M L XL','In stock','A contemporary bubu, cut for expressive movement.','Cotton','Resist-dye','Kano, Nigeria','Small batch'],
 ['TULIP Dress','tulip-dress','Dress','Into The Tropic',245000,'XS S M L','In stock','A refined occasion dress with soft structure.','Cotton blend','Hand dyed','Lagos, Nigeria','Limited edition'],
 ['OVI Jumpsuit','ovi-jumpsuit','Jumpsuit','OVI',220000,'XS S M L XL','In stock','A confident one-piece in a relaxed silhouette.','Cotton','Indigo resist','Kano, Nigeria','Small batch'],
 ['AVO II','avo-ii','Kaftan','ROTS II — Saharan Light',275000,'S M L XL','In stock','A modern heirloom, carefully cut and finished.','Handwoven cotton','Natural indigo','Lagos, Nigeria','Limited edition'],
 ['UTÔ Archive','uto-archive','Dress','PULCHRITUDE',185000,'','Archive','An archival piece preserved in the HAJAAR story.','Akwete cotton','Natural dye','Abia State, Nigeria','Archive'],
 ['HAJAAR Hand-Woven Akwete Clutch','akwete-clutch','Accessory','EHI',65000,'One size','In stock','A tactile hand-woven companion piece.','Akwete cotton','Handwoven','Abia State, Nigeria','Small batch'],
 ['Men’s Tailored Kaftan — Indigo','mens-indigo-kaftan','Kaftan','HAJAAR Men',350000,'S M L XL','In stock','Tailored kaftan set; sample catalog entry pending verification.','Cotton','Indigo vat dye','Lagos, Nigeria','Made to order'],
 ['Men’s Tailored Kaftan — Sand','mens-sand-kaftan','Kaftan','HAJAAR Men',350000,'S M L XL','In stock','Tailored kaftan set; sample catalog entry pending verification.','Cotton','Natural dye','Lagos, Nigeria','Made to order'],
];
export const products: Product[] = women.map(([name,slug,category,collection,price,sizes,inventory,story,technique,dye,provenance,edition],i)=>({
 sku:`HJ-${String(i+1).padStart(3,'0')}`, slug, name, category, gender:i>9?'men':'women', collection, price,
 currency:'NGN', sizes:sizes ? (sizes==='One size'?['One size']:sizes.split(' ')) : [], availableSizes: inventory==='In stock'? (sizes ? (sizes==='One size'?['One size']:sizes.split(' ')) : []) : [], inventory: inventory==='Archive'?'archive':inventory==='Sold out'?'sold_out':'in_stock',
 image:`/media/${slug}.webp`, macroImage:'/media/textile-macro.webp', alt:`Editorial placeholder for ${name}`, composition:'Cotton; final fiber composition to be verified', technique, dye, provenance, edition, story, related:['akwete-clutch','hala-kaftan']
}));
