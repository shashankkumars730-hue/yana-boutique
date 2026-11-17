import {createFileRoute} from '@tanstack/react-router';
import {useEffect,useState} from 'react';
import {supabase} from '@/integrations/supabase/client';
import {AuthCard,Field} from '@/components/shop/AccountShell';
import {Button} from '@/components/ui/button';
import {shopHead} from '@/lib/commerce/head';
export const Route=createFileRoute('/reset-password')({head:()=>shopHead('Set a new password','Reset your customer account password securely.'),component:Reset});
function Reset(){const [recovery,setRecovery]=useState(false);const [password,setPassword]=useState('');const [msg,setMsg]=useState('');useEffect(()=>{setRecovery(window.location.hash.includes('type=recovery'));},[]);return <AuthCard title="Set a new password" subtitle="Account recovery"><form className="space-y-4" onSubmit={async e=>{e.preventDefault();if(!recovery){setMsg('Open the password-reset link from your email.');return;}const {error}=await supabase.auth.updateUser({password});setMsg(error?.message??'Password updated. You can now sign in.');}}><Field label="New password" type="password" minLength={8} required value={password} onChange={e=>setPassword(e.target.value)}/><Button variant="luxe" type="submit">Update password</Button><p role="status">{msg}</p></form></AuthCard>}
