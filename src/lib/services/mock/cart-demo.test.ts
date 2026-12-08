import {describe,it,expect} from 'vitest';
import {DemoCart} from './cart-demo';
import {products} from '../../../data/products';

describe('explicitly ephemeral demo bag',()=>{
  const product=products.find(p=>p.inventory==='in_stock'&&p.availableSizes.length)!;
  it('validates product and size before committing',()=>{
    const cart=new DemoCart();
    expect(()=>cart.add('a',products,[{sku:product.sku,size:'not-a-size',quantity:1}])).toThrow();
    expect(cart.get('a')).toEqual([]);
    const result=cart.add('a',products,[{sku:product.sku,size:product.availableSizes[0],quantity:1}]);
    expect(result[0].size).toBe(product.availableSizes[0]);
    expect(cart.get('b')).toEqual([]);
  });
  it('rejects the entire bundle if one item is invalid',()=>{
    const cart=new DemoCart();
    expect(()=>cart.add('a',products,[{sku:product.sku,size:product.availableSizes[0],quantity:1},{sku:'missing',size:'M',quantity:1}])).toThrow();
    expect(cart.get('a')).toEqual([]);
  });
  it('updates and removes a confirmed line',()=>{
    const cart=new DemoCart();const [line]=cart.add('a',products,[{sku:product.sku,size:product.availableSizes[0],quantity:1}]);
    expect(cart.change('a',line.key,2)[0].quantity).toBe(2);
    expect(cart.change('a',line.key,0)).toEqual([]);
  });
});
