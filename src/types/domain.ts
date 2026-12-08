export type Gender = 'women' | 'men';
export type Category = 'Kaftan' | 'Bubu' | 'Dress' | 'Sets' | 'Jumpsuit' | 'Accessory';
export type Currency = 'NGN' | 'USD' | 'GBP' | 'EUR';
export interface Product {
  sku: string; slug: string; name: string; category: Category; gender: Gender; collection: string;
  price: number; currency: 'NGN'; sizes: string[]; availableSizes: string[]; inventory: 'in_stock' | 'sold_out' | 'archive';
  image: string; macroImage: string; alt: string; permalink: string; gallery: string[]; composition: string; technique: string; dye: string;
  provenance: string; edition: string; related: string[]; story: string;
}
export interface CartLine { key: string; product: Product; size: string; quantity: number; }
