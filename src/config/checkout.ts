export type CheckoutPlan = {
  monthly: string;
  yearly: string;
  priceMonthly: string;
  priceYearly: string;
  hasDiscount: boolean;
};

export type CheckoutConfig = {
  default: CheckoutPlan;
  coupons: Record<string, CheckoutPlan>;
};

export const checkoutConfig: CheckoutConfig = {
  default: {
    monthly: "https://checkout.applyfy.com.br/checkout/cmrjfn9730jr901olwnzyqr8p?offer=I30KR65",
    yearly: "https://checkout.applyfy.com.br/checkout/cmrjfn9730jr901olwnzyqr8p?offer=PHJTV3G",
    priceMonthly: "245,00",
    priceYearly: "497,00",
    hasDiscount: false,
  },
  coupons: {
    "AGORA40": {
      monthly: "https://checkout.applyfy.com.br/checkout/cmrjfn9730jr901olwnzyqr8p?offer=K6IXWWQ",
      yearly: "https://checkout.applyfy.com.br/checkout/cmrjfn9730jr901olwnzyqr8p?offer=OO947ZE",
      priceMonthly: "145,00",
      priceYearly: "197,00",
      hasDiscount: true,
    },
    "DESCONTO20": {
      monthly: "#link-mensal-cupom2",
      yearly: "#link-vitalicio-cupom2",
      priceMonthly: "145,00",
      priceYearly: "197,00",
      hasDiscount: true,
    }
  }
};
