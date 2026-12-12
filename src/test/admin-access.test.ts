import { describe, expect, it, vi } from 'vitest';

vi.mock('@tanstack/react-start', () => ({
  createServerFn: () => {
    const chain = {
      middleware: () => chain,
      inputValidator: () => chain,
      handler: (handler: unknown) => handler,
    };
    return chain;
  },
}));
vi.mock('@/integrations/supabase/auth-middleware', () => ({ requireSupabaseAuth: {} }));

import { adminRead, adminAction, adminSaveProduct, adminCategoryOptions } from '@/lib/commerce/admin.functions';

type Handler = (input: { data: unknown; context: unknown }) => Promise<unknown>;
describe('administrator authorization', () => {
  for (const [name, fn] of Object.entries({ adminRead, adminAction, adminSaveProduct, adminCategoryOptions })) {
    it(`${name} denies a signed-in customer without an administrator role`, async () => {
      const rpc = vi.fn().mockResolvedValue({ data: false, error: null });
      const from = vi.fn();
      await expect((fn as unknown as Handler)({ data: {}, context: { userId: 'customer-account', supabase: { rpc, from } } })).rejects.toThrow();
      expect(rpc).toHaveBeenCalledWith('has_role', { _user_id: 'customer-account', _role: 'admin' });
      expect(from).not.toHaveBeenCalled();
      expect(rpc).toHaveBeenCalledTimes(1);
    });
  }
  it('denies administrator reads if the role lookup fails', async () => {
    const rpc = vi.fn().mockResolvedValue({ data: null, error: { message: 'Unavailable' } });
    await expect((adminRead as unknown as Handler)({ data: { section: 'overview' }, context: { userId: 'account', supabase: { rpc } } })).rejects.toThrow('Administrator access required');
    expect(rpc).toHaveBeenCalledTimes(1);
  });
});