import {createFileRoute} from '@tanstack/react-router';
import {LiveOrder} from '@/components/shop/LiveOrder';
import {shopHead} from '@/lib/commerce/head';
export const Route=createFileRoute('/order/$orderNo')({head:()=>shopHead('Your order','View your private order, payment and delivery updates.'),component:()=>{const {orderNo}=Route.useParams();return <div className="container-luxe max-w-3xl py-12"><LiveOrder orderNo={orderNo}/></div>}});
