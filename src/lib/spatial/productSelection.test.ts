import {describe,it,expect} from 'vitest';
import {products} from '../../data/products';
import {filterProducts,purchasableProducts,resolveProduct,firstValidSize} from './productSelection';

describe('spatial product selection against the Hajaar product feed',()=>{
 it('filters category and gender without mutating the live catalog',()=>{
  const before=products.length;
  const kaftans=filterProducts(products,'women','Kaftan');
  expect(kaftans.length).toBeGreaterThan(0);
  expect(kaftans.every(p=>p.gender==='women'&&p.category==='Kaftan')).toBe(true);
  expect(filterProducts(products,'men')).toHaveLength(0); // no off-rack men products are published by the feed
  expect(products.length).toBe(before);
 });
 it('resolves missing deep links safely',()=>expect(resolveProduct(products,'missing')).toBeNull());
 it('selects an actual size offered by Hajaar',()=>{
  const rana=products.find(p=>p.slug==='rana-kaftan');
  expect(rana).toBeDefined();
  expect(firstValidSize(rana!)).toBe('UK 6');
 });
 it('excludes sold-out pieces from a purchasable look',()=>{
  const result=purchasableProducts(products,['hala-kaftan','meyi-set'],{});
  expect(result.map(x=>x.product.slug)).toEqual(['hala-kaftan']);
  expect(result[0]?.size).toBe('UK 6');
 });
});
