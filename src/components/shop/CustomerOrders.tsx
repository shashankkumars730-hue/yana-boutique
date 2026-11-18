import {useQuery} from '@tanstack/react-query';
import {useServerFn} from '@tanstack/react-start';
import {Link} from '@tanstack/react-router';
import {myOrders} from '@/lib/commerce/orders.functions';
import {useCustomer} from '@/lib/commerce/context';
import {formatPrice} from '@/lib/pricing';
import {SignInRequired} from './AccountShell';
export function CustomerOrders(){const {user,ready}=useCustomer();const read=useServerFn(myOrders);const {data,error,isLoading}=useQuery({queryKey:['my-orders',user?.id],queryFn:()=>read(),enabled:!!user});if(!ready||isLoading)return <p>Loading orders…</p>;if(!user)return <SignInRequired what="your orders"/>;if(error)return <p>{error.message}</p>;return <div>{data?.length?data.map(o=><Link key={o.id} to="/order/$orderNo" params={{orderNo:o.order_no}} className="flex flex-wrap justify-between gap-4 border-b py-5"><span>{o.order_no}<small className="mt-1 block text-muted-foreground">{new Date(o.created_at??'').toLocaleDateString('en-IN')}</small></span><span>{formatPrice(o.total)}<small className="mt-1 block text-muted-foreground">{o.status.replaceAll('_',' ')} · {o.payment_status.replaceAll('_',' ')}</small></span></Link>):<p className="mt-4 text-muted-foreground">No orders yet.</p>}</div>}
