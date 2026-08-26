export async function handlePaystackWebhookFunction(event: any) {
  return {
    received: true,
    eventType: event?.type || 'charge.success',
  };
}
