export const deliveryOption = [
  {
    id: "1",
    deliveryDays: 7,
    priceCents: 0,
  },
  {
    id: "2",
    deliveryDays: 3,
    priceCents: 499,
  },
  {
    id: "3",
    deliveryDays: 1,
    priceCents: 999,
  },
];

export function getDeliveryOption (deliveryOptionId) {
   let DeliveryOption1;

    deliveryOption.forEach((option) => {
      if (option.id === deliveryOptionId) {
        DeliveryOption1 = option;
      }
    });
    return DeliveryOption1 || deliveryOption[0]
}
