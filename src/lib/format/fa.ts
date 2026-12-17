const persian = new Intl.NumberFormat('fa-IR');
export const digits=(value:number)=>persian.format(value);
export function rial(value:number){
  if(!Number.isSafeInteger(value)||value<0) throw new RangeError('Invalid IRR');
  return `${digits(value)} ریال`;
}
export const latin=(input:string)=>input.replace(/[۰-۹٠-٩]/g,d=>String(d.charCodeAt(0)%16));
export const normalize=(input:string)=>latin(input).trim().toLowerCase().replace(/ك/g,'ک').replace(/[يى]/g,'ی').replace(/[\s\u200c\u064B-\u065F]/g,'');
export function persianDate(date:Date){
  return new Intl.DateTimeFormat('fa-IR-u-ca-persian',{dateStyle:'long',timeZone:'Asia/Tehran'}).format(date);
}
export const unavailable='این محصول در منطقه انتخاب‌شده موجود نیست.';
