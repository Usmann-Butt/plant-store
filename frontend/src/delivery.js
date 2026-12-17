export const FREE_DELIVERY_FROM = 2000;
export const DELIVERY_FEE = 200;

export function getDelivery(subtotal) {
  return subtotal >= FREE_DELIVERY_FROM ? 0 : DELIVERY_FEE;
}