import {createFileRoute} from '@tanstack/react-router';
import {LiveOrder} from '@/components/shop/LiveOrder';
import {shopHead} from '@/lib/commerce/head';
export const Route=createFileRoute('/account/orders/$orderId')({head:()=>shopHead('Order details','Your private order details.'),component:()=>{const {orderId}=Route.useParams();return <LiveOrder orderNo={orderId}/>}});
