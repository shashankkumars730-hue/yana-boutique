import {shopHead} from '@/lib/commerce/head';
import {createFileRoute,Outlet} from '@tanstack/react-router';
export const Route=createFileRoute('/account/orders')({head:()=>shopHead('Customer order history','Your private YANA BOUTIQUE order history.'),component:()=> <Outlet/>});
