import {createFileRoute} from '@tanstack/react-router';
import {AdminConsole} from '@/components/shop/AdminConsole';
import {shopHead} from '@/lib/commerce/head';
export const Route=createFileRoute('/admin')({head:()=>shopHead('Store administration','Secure YANA BOUTIQUE shop management.'),component:AdminConsole});
