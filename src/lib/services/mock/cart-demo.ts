import type {Product, CartLine} from '@/types/domain';

/** Non-durable demonstration only. No WooCommerce mutation or stock reservation. */
export class DemoCart {
  private sessions = new Map<string, CartLine[]>();
  get(id: string) { return this.sessions.get(id) ?? []; }
  add(id: string, catalog: Product[], items: {sku:string; size:string; quantity:number}[]) {
    if (!items.length || items.length > 20) throw new Error('Select at least one piece.');
    const next = this.get(id).map(line => ({...line}));
    for (const item of items) {
      const product = catalog.find(p => p.sku === item.sku);
      if (!product || product.inventory !== 'in_stock' || !product.availableSizes.includes(item.size)) throw new Error(`${product?.name ?? item.sku}: size or product is unavailable in the catalog.`);
      if (!Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 10) throw new Error('Invalid quantity.');
      const key = `${item.sku}:${item.size}`;
      const line = next.find(entry => entry.key === key);
      if (line) { if (line.quantity + item.quantity > 10) throw new Error(`${product.name}: maximum quantity is 10.`); line.quantity += item.quantity; }
      else next.push({key,product,size:item.size,quantity:item.quantity});
    }
    this.sessions.set(id, next);
    return next;
  }
  change(id:string,key:string,quantity:number) {
    const lines = this.get(id);
    if (!Number.isInteger(quantity) || quantity < 0 || quantity > 10 || !lines.some(l=>l.key===key)) throw new Error('Invalid cart update.');
    const next = lines.flatMap(l=>l.key!==key?[l]:quantity?[{...l,quantity}]:[]);
    this.sessions.set(id,next); return next;
  }
}
export const demoCart = new DemoCart();
