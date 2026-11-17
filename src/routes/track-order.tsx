import {createFileRoute,Link} from '@tanstack/react-router';
import {useState} from 'react';
import {LiveOrder} from '@/components/shop/LiveOrder';
import {Field} from '@/components/shop/AccountShell';
import {Button} from '@/components/ui/button';
import {PageHeader} from '@/components/shop/Section';
import {shopHead} from '@/lib/commerce/head';
export const Route=createFileRoute('/track-order')({head:()=>shopHead('Track your order','Securely view your order with your private access code.'),component:Track});
function Track(){const [no,setNo]=useState('');const [selected,setSelected]=useState('');return <><PageHeader title="Track your order"/><div className="container-luxe max-w-3xl"><form className="mb-8 flex flex-wrap items-end gap-4" onSubmit={e=>{e.preventDefault();setSelected(no.trim())}}><Field label="Order number" value={no} required onChange={e=>setNo(e.target.value)}/><Button type="submit" variant="luxe">View order</Button><Link to="/login" className="text-sm underline">Sign in for your orders</Link></form>{selected&&<LiveOrder orderNo={selected}/>}</div></>}
