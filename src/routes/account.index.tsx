import {createFileRoute} from '@tanstack/react-router';
import {CustomerOrders} from '@/components/shop/CustomerOrders';
import {shopHead} from '@/lib/commerce/head';
export const Route=createFileRoute('/account/')({head:()=>shopHead('My account','Your customer account and orders.'),component:()=> <><h1 className="text-4xl">My account</h1><div className="mt-6"><CustomerOrders/></div></>});
