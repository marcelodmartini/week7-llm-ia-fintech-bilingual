export async function createDisputeDraft(args: Record<string, unknown>) {
  return {
    draftId: "disp_draft_001",
    customerId: args.customerId,
    transactionId: args.transactionId,
    reason: args.reason,
    status: "draft_created"
  };
}
