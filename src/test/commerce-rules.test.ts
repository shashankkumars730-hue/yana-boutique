import {describe,it,expect} from 'vitest';
import {canAdvanceOrder,verifiedRevenue,checkoutInput,paymentInput} from '@/lib/commerce/schemas';
describe('commerce safety',()=>{
 it('does not count pending or rejected payments as revenue',()=>expect(verifiedRevenue([{status:'verified',amount:1500},{status:'pending',amount:700},{status:'rejected',amount:400}])).toBe(1500));
 it('blocks fulfilment before actual payment verification',()=>expect(canAdvanceOrder('confirmed','pending','processing')).toBe(false));
 it('does not skip fulfilment stages',()=>expect(canAdvanceOrder('confirmed','verified','delivered')).toBe(false));
 it('allows the verified next stage',()=>expect(canAdvanceOrder('confirmed','verified','processing')).toBe(true));
 it('rejects malformed manual payment references',()=>expect(paymentInput.safeParse({orderNo:'YANA-123',token:'',reference:'abc'}).success).toBe(false));
 it('rejects quantities exceeding ten',()=>expect(checkoutInput.shape.lines.safeParse([{productId:'x',quantity:11}]).success).toBe(false));
});
