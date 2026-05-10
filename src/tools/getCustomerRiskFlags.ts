export async function getCustomerRiskFlags(args: Record<string, unknown>) {
  return {
    customerId: args.customerId,
    accountTakeoverRisk: "medium",
    recentDeviceChange: true,
    recentPasswordReset: false,
    unusualGeography: true
  };
}
