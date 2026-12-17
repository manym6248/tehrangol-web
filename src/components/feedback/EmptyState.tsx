import Link from 'next/link';
import {Flower2} from 'lucide-react';
export function EmptyState({children}:{children:React.ReactNode}){return <div className="empty"><Flower2 size={38}/><p>{children}</p><Link href="/products" className="btn">مشاهده همه گل‌ها</Link></div>}
