import {createFileRoute} from '@tanstack/react-router';
import {useCustomer} from '@/lib/commerce/context';
import {SignInRequired} from '@/components/shop/AccountShell';
import {shopHead} from '@/lib/commerce/head';
export const Route=createFileRoute('/account/profile')({head:()=>shopHead('Personal information','Your customer account information.'),component:Profile});
function Profile(){const {user}=useCustomer();return <><h1 className="mb-6 text-4xl">Personal information</h1>{user?<p>{user.email}</p>:<SignInRequired what="your account information"/>}</>}
