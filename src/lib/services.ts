// Customer-facing actions that require the backend (Part 2).
// They return an honest "not yet available" result instead of pretending to succeed.
export type ServiceResult = { ok: true; message: string } | { ok: false; message: string };

const pending = (what: string): ServiceResult => ({ ok: false, message: `${what} will be available very soon.` });

export const subscribeNewsletter = async (_email: string) => pending("Newsletter sign-up");
export const signIn = async (_e: string, _p: string) => pending("Customer sign-in");
export const signUp = async (_e: string, _p: string, _name: string) => pending("Account registration");
export const requestPasswordReset = async (_e: string) => pending("Password reset");
export const placeOrder = async (_payload: unknown) => pending("Online ordering");
export const trackOrder = async (_orderNo: string, _contact: string) => pending("Order tracking");
export const submitReturn = async (_payload: unknown) => pending("Return requests");
export const submitReview = async (_payload: unknown) => pending("Reviews");
