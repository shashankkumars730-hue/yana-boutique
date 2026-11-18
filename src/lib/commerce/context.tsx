import { createContext,useContext,useEffect,useState,type ReactNode,type ImgHTMLAttributes } from 'react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useRouter } from '@tanstack/react-router';
import type { User } from '@supabase/supabase-js';
import { readContent,signedMedia } from './catalog.functions';
import { storeSettings } from '@/lib/store/settings';
const Auth=createContext<{user:User|null;ready:boolean}>({user:null,ready:false});
export function CommerceProvider({children}:{children:ReactNode}) { const router=useRouter();const [user,setUser]=useState<User|null>(null);const [ready,setReady]=useState(false);const {data}=useQuery({queryKey:['store-content'],queryFn:()=>readContent(),staleTime:30000});useEffect(()=>{supabase.auth.getUser().then(({data})=>{setUser(data.user);setReady(true)});},[router.state.location.href,data]);useEffect(()=>{if(data?.settings&&typeof data.settings==='object'&&!Array.isArray(data.settings))Object.assign(storeSettings,data.settings);},[data]);return <Auth.Provider value={{user,ready}}>{children}</Auth.Provider>; }
export function useCustomer(){return useContext(Auth)}
export function useSettings(){const {data}=useQuery({queryKey:['store-content'],queryFn:()=>readContent(),staleTime:30000});return {...storeSettings,...(data?.settings as Partial<typeof storeSettings>??{})};}
export function ShopImage({src,...props}:ImgHTMLAttributes<HTMLImageElement>){const {data}=useQuery({queryKey:['signed-media',src],queryFn:()=>signedMedia({data:src??''}),enabled:!!src?.startsWith('storage:'),staleTime:30*60000});return <img {...props} src={src?.startsWith('storage:')?data:src}/>;}
