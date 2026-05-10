export async function getTransactionStatus(args: Record<string, unknown>) {
  return {
    transactionId: args.transactionId,
    customerId: args.customerId,
    status: "posted",
    amount: 48200,
    currency: "ARS",
    merchant: "Carrefour",
    possibleDuplicate: false
  };
}
