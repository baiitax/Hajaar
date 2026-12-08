import type {Currency} from '@/types/domain';
export const currencySymbols:Record<Currency,string>={NGN:'₦',USD:'$',GBP:'£',EUR:'€'};
/** No authoritative non-NGN price table/rate source is configured. Never turn an illustrative FX estimate into a displayed offer. */
export function formatPrice(ngn:number,currency:Currency='NGN'):string{
 if(currency!=='NGN')return `Price unavailable in ${currency}`;
 return new Intl.NumberFormat('en-NG',{style:'currency',currency:'NGN',maximumFractionDigits:0}).format(ngn);
}
