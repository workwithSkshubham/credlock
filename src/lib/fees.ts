/** Proposed fees, in percent. */
export const CLIENT_FEE_PERCENT = 3;
export const FREELANCER_FEE_PERCENT = 7;

/** The client fee is added to the milestone; the freelancer fee is taken from it. */
export function feeBreakdown(amount: number) {
  const clientFee = Math.round((amount * CLIENT_FEE_PERCENT) / 100);
  const freelancerFee = Math.round((amount * FREELANCER_FEE_PERCENT) / 100);
  return {
    amount,
    clientFee,
    freelancerFee,
    clientPays: amount + clientFee,
    freelancerReceives: amount - freelancerFee,
  };
}
