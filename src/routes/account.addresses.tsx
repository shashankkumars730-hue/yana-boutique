import {createFileRoute} from '@tanstack/react-router';
import {CustomerAddresses} from '@/components/shop/CustomerAddresses';
import {shopHead} from '@/lib/commerce/head';
export const Route=createFileRoute('/account/addresses')({head:()=>shopHead('Saved addresses','Manage your delivery addresses.'),component:()=> <><h1 className="mb-6 text-4xl">Saved addresses</h1><CustomerAddresses/></>});
