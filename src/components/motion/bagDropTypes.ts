export type BagDropItem={garmentId:string;variantId?:string;imageSrc:string;sourceRect:DOMRect;quantity:number;label:string;tone?:string};
export type BagDropRequest={items:BagDropItem[];onComplete?:()=>void};
export type BagDropController={drop:(request:BagDropRequest)=>boolean;busy:boolean};
