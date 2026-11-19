import {createFileRoute} from '@tanstack/react-router';
import {CustomerOrders} from '@/components/shop/CustomerOrders';
import {PageHeader} from '@/components/shop/Section';
import {shopHead} from '@/lib/commerce/head';
export const Route=createFileRoute('/returns')({head:()=>shopHead('Returns & refunds','Select a delivered order to request a return and view refund decisions.'),component:()=> <><PageHeader title="Returns & refunds"/><div className="container-luxe max-w-3xl"><CustomerOrders/></div></>});
