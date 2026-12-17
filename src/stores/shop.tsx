'use client';
import {createContext,useContext,useEffect,useState,type ReactNode} from 'react';
import {createStore,useStore} from 'zustand';
import type {Selection,Showcase} from '@/features/catalog/model';
export type Panel='menu'|'search'|'favorites'|'geo'|'cart'|null;
export type Address={id:string;region:string;name:string;phone:string;street:string;gift:boolean};
export type Delivery={address:string;day:string;slot:string};
export type Draft={id:string;lines:Selection[];day:string;slot:string;cancelled:boolean};
const cleared:Delivery={address:'',day:'',slot:''};
type ShopState={
 panel:Panel;region:string;favorites:string[];lines:Selection[];signedIn:boolean;addresses:Address[];delivery:Delivery;draft:Draft|null;
 open:(panel:Panel)=>void;selectRegion:(slug:string)=>void;favorite:(slug:string)=>void;
 add:(line:Selection)=>void;remove:(index:number)=>void;change:(index:number,n:number)=>void;
 signIn:()=>void;signOut:()=>void;saveAddress:(a:Address)=>void;removeAddress:(id:string)=>void;schedule:(value:Partial<Delivery>)=>void;
 review:()=>void;discardDraft:()=>void;
};
export function makeShop(){return createStore<ShopState>((set)=>({
 panel:null,region:'',favorites:[],lines:[],signedIn:false,addresses:[],delivery:cleared,draft:null,
 open:panel=>set({panel}),selectRegion:region=>set(s=>s.region===region?{panel:null}:{region,panel:null,delivery:cleared,draft:null}),
 favorite:slug=>set(({favorites})=>({favorites:favorites.includes(slug)?favorites.filter(s=>s!==slug):[slug,...favorites]})),
 add:line=>set(({lines})=>({lines:[...lines,line],panel:'cart',draft:null})),
 remove:index=>set(({lines})=>({lines:lines.filter((_,i)=>i!==index),draft:null})),
 change:(index,n)=>{if(Number.isSafeInteger(n)&&n>0)set(({lines})=>({lines:lines.map((line,i)=>i===index?{...line,quantity:n}:line),draft:null}))},
 signIn:()=>set({signedIn:true}),signOut:()=>set({signedIn:false,lines:[],addresses:[],delivery:cleared,draft:null}),
 saveAddress:a=>set(s=>({addresses:[a,...s.addresses.filter(v=>v.id!==a.id)],delivery:{...cleared,address:a.id},draft:null})),
 removeAddress:id=>set(s=>({addresses:s.addresses.filter(a=>a.id!==id),delivery:id===s.delivery.address?cleared:s.delivery,draft:null})),
 schedule:value=>set(s=>({delivery:{...s.delivery,...value},draft:null})),
 review:()=>set(s=>s.draft&&!s.draft.cancelled?{}:{draft:{id:crypto.randomUUID(),lines:s.lines,day:s.delivery.day,slot:s.delivery.slot,cancelled:false}}),
 discardDraft:()=>set(s=>({draft:s.draft?{...s.draft,cancelled:true}:null})),
}));}
const Context=createContext<{store:ReturnType<typeof makeShop>;catalog:Showcase}|null>(null);
export function StoreProvider({children,catalog}:{children:ReactNode;catalog:Showcase}){
 const [store]=useState(makeShop);
 useEffect(()=>{
 if(!catalog.districts.length)return;
 const key='tg:preview:preferences:v1';
 try{
 const data=JSON.parse(localStorage.getItem(key)??'{}');
 store.setState({region:catalog.districts.find(d=>d.slug===data.region)?.slug??'',favorites:catalog.flowers.filter(f=>Array.isArray(data.favorites)&&data.favorites.includes(f.slug)).map(f=>f.slug)});
 }catch{/* storage disabled: session memory only */}
 return store.subscribe(({region,favorites},prev)=>{if(prev.region!==region||prev.favorites!==favorites){try{localStorage.setItem(key,JSON.stringify({region,favorites}))}catch{/* preferences are optional */}}});
 },[catalog,store]);
 return <Context.Provider value={{store,catalog}}>{children}</Context.Provider>;
}
function useContextValue(){const c=useContext(Context);if(!c)throw Error('Missing StoreProvider');return c;}
export const useCatalog=()=>useContextValue().catalog;
export function useShop<T>(selector:(s:ShopState)=>T){return useStore(useContextValue().store,selector)}
export function useDistrict(){const slug=useShop(s=>s.region);return useCatalog().districts.find(d=>d.slug===slug)}
