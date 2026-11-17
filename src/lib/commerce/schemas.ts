import { z } from 'zod';
export const customerSchema = z.object({fullName:z.string().trim().min(2).max(100),mobile:z.string().regex(/^[6-9]\d{9}$/),email:z.string().email().max(255),address:z.string().trim().min(8).max(500),city:z.string().trim().min(2).max(80),state:z.string().trim().min(2).max(80),pincode:z.string().regex(/^[1-9]\d{5}$/),instructions:z.string().max(300).optional()});
export const checkoutInput = z.object({customer:customerSchema,lines:z.array(z.object({productId:z.string().min(1),quantity:z.number().int().min(1).max(10),size:z.string().optional(),colour:z.string().optional()})).min(1).max(50),key:z.string().uuid(),token:z.string().min(32).max(128),coupon:z.string().optional()});
export const orderAccess = z.object({orderNo:z.string().min(4).max(40),token:z.string().max(128).default('')});
export const paymentInput = orderAccess.extend({reference:z.string().regex(/^[A-Za-z0-9-]{6,64}$/)});
export function canAdvanceOrder(status:string,payment:string,next:string) { return payment==='verified' && ({confirmed:'processing',processing:'shipped',shipped:'delivered'} as Record<string,string>)[status]===next; }
export function verifiedRevenue(payments:{status:string;amount:number}[]) { return payments.filter(p=>p.status==='verified').reduce((s,p)=>s+p.amount,0); }
