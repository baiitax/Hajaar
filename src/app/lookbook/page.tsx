import type {Metadata} from 'next';
import {SpatialStorefront} from '@/components/spatial/SpatialStorefront';
import {products} from '@/data/products';
import {editorialLooks} from '@/data/looks';

export async function generateMetadata({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}):Promise<Metadata>{
 const params=await searchParams;
 const requested=typeof params.product==='string'?params.product:undefined;
 const chapterSlug=typeof params.chapter==='string'?params.chapter:undefined;
 const chapter=editorialLooks.find(look=>look.slug===chapterSlug)||editorialLooks.find(look=>look.pieces.includes(requested||''));
 const product=products.find(item=>item.slug===requested && (!chapter || chapter.pieces.includes(item.slug)));
 const title=product?`${product.name} | HAJAAR Lookbook`:chapter?`${chapter.title} | HAJAAR Lookbook`:'HAJAAR Lookbook | Explore the Collections';
 const description=product?`${product.name} from ${product.collection}. ${product.story}`:chapter?`${chapter.description} Discover the pieces in this HAJAAR look.`:'Explore HAJAAR collections, discover the stories behind each piece and browse the lookbook.';
 const image=product?.image||products.find(item=>item.slug===(chapter||editorialLooks[0]).pieces[0])?.image;
 return {title,description,openGraph:{type:'website',siteName:'HAJAAR',title,description,...(image?{images:[{url:image,alt:product?`${product.name} by HAJAAR`:'HAJAAR lookbook product photography'}]}:{})},twitter:{card:'summary_large_image',title,description,...(image?{images:[image]}:{})}};
}
export default function LookbookPage(){return <SpatialStorefront/>}
