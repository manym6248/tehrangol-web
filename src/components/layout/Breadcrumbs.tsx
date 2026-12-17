import Link from 'next/link';
import {ChevronLeft} from 'lucide-react';
export function Breadcrumbs({title,parent}:{title:string;parent?:[string,string]}){return <nav className="crumbs" aria-label="مسیر صفحه"><Link href="/">خانه</Link><ChevronLeft size={16}/>{parent&&<><Link href={parent[1]}>{parent[0]}</Link><ChevronLeft size={16}/></>}<span aria-current="page">{title}</span></nav>}
