// Display models only. No field here defines the TG-API wire format.
export type Tile = { slug:string; title:string; photo:string };
export type Charge='PER_UNIT'|'PER_LINE'|'PER_ORDER';
export type Choice={label:string; extra:number; charge:Charge};
export type OptionGroup={title:string; required:boolean; limit:number; choices:Choice[]};
export type Flower=Tile & {
  alt:string; caption:string; category:string; occasions:string[];
  displayRial:number; color:string; options:OptionGroup[];
};
export type Region={slug:string; label:string; unavailable:string[]};
export type Slot={label:string;full:boolean};
export type Day={date:string;slots:Slot[]};
export type Showcase={flowers:Flower[]; categories:Tile[]; occasions:Tile[]; districts:Region[];days:Day[]};
export type Selection={slug:string; quantity:number; choices:string[][]; message:string};
export const photo=(name:string)=>`/images/${name}.webp`;
export const blankCatalog:Showcase={flowers:[],categories:[],occasions:[],districts:[],days:[]};
export const isBlocked=(p:Flower,region?:Region)=>!!region?.unavailable.includes(p.slug);
export const chargeNames:Record<Charge,string>={PER_UNIT:'هر عدد',PER_LINE:'هر ردیف',PER_ORDER:'هر سفارش'};
export function estimate(lines:Selection[],flowers:Flower[]){
 const charged=new Set<string>();let items=0,extras=0;
 for(const line of lines){const item=flowers.find(x=>x.slug===line.slug);if(!item||!Number.isSafeInteger(line.quantity)||line.quantity<1)throw Error('Invalid selection');
 items+=item.displayRial*line.quantity;
 item.options.forEach((group,index)=>{for(const choice of group.choices){if(!line.choices[index]?.includes(choice.label))continue;
 const id=JSON.stringify([group.title,choice.label,choice.extra]);if(choice.charge==='PER_ORDER'){if(charged.has(id))continue;charged.add(id)}
 extras+=choice.extra*(choice.charge==='PER_UNIT'?line.quantity:1);
 }});
 }
 if(!Number.isSafeInteger(items+extras))throw RangeError('Unsafe IRR');
 return {items,extras,subtotal:items+extras};
}
