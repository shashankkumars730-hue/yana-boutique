import {createFileRoute} from '@tanstack/react-router';
import {CustomerOrders} from '@/components/shop/CustomerOrders';
import {shopHead} from '@/lib/commerce/head';
export const Route=createFileRoute('/account/orders/')({head:()=>shopHead('My orders','View your customer orders.'),component:()=> <><h1 className="text-4xl">My orders</h1><CustomerOrders/></>});
