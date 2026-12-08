import {describe,expect,it} from 'vitest';
import {products} from '../../data/products';
import {productInquiry,productWhatsApp,INSTAGRAM_PROFILE} from './productReachOut';
describe('product enquiry',()=>{
 it('carries the selected item, size and both links into WhatsApp text',()=>{const p=products[0];const message=productInquiry(p,'UK 10');const url=new URL(productWhatsApp(p,'UK 10'));expect(url.hostname).toBe('wa.me');expect(url.searchParams.get('text')).toBe(message);expect(message).toContain(p.name);expect(message).toContain(p.sku);expect(message).toContain(p.permalink);expect(message).toContain(p.image);expect(message).toContain('UK 10')});
 it('asks for sizing guidance when no size is selected',()=>{expect(productInquiry(products[0])).toContain('I would appreciate guidance')});
 it('uses the supplied Instagram profile',()=>expect(new URL(INSTAGRAM_PROFILE).hostname).toBe('www.instagram.com'));
});
