import type {Product,Gender} from '../../types/domain';
export type CategoryFilter='All'|Product['category'];
export function filterProducts(catalog:Product[],gender:Gender,category:CategoryFilter='All'){return catalog.filter(p=>p.gender===gender&&(category==='All'||p.category===category))}
export function resolveProduct(catalog:Product[],slug:string|null|undefined){return slug?catalog.find(p=>p.slug===slug)||null:null}
export function firstValidSize(product:Product){return product.availableSizes.find(size=>product.sizes.includes(size))||''}
export function purchasableProducts(catalog:Product[],slugs:string[],sizes:Record<string,string>={}){return slugs.flatMap(slug=>{const p=resolveProduct(catalog,slug);if(!p||p.inventory!=='in_stock')return[];const size=sizes[p.slug]||firstValidSize(p);return size&&p.availableSizes.includes(size)?[{product:p,size}]:[]})}
