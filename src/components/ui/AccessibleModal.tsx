'use client';
import {useEffect,useId,useRef,type ReactNode} from 'react';
import {X} from 'lucide-react';
export function AccessibleModal({children,title,close,drawer=false}:{children:ReactNode;title:string;close:()=>void;drawer?:boolean}){
 const ref=useRef<HTMLDialogElement>(null);const id=useId();
 useEffect(()=>{const el=ref.current!;const old=document.body.style.overflow;document.body.style.overflow='hidden';el.showModal();el.querySelector<HTMLInputElement>('input[type=search]')?.focus();return()=>{el.close();document.body.style.overflow=old}},[]);
 return <dialog ref={ref} className={drawer?'drawer':''} aria-labelledby={id} onCancel={e=>{e.preventDefault();close()}} onClick={e=>{if(e.target===e.currentTarget)close()}}>
 <div className="dialog-content"><div className="flex items-center justify-between gap-3 mb-5"><h2 id={id}>{title}</h2><button type="button" className="round" onClick={close} aria-label="بستن"><X/></button></div>{children}</div></dialog>
}
