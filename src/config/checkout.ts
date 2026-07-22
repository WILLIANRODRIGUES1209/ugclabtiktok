export type CheckoutPlan = {
  monthly: string;
  yearly: string;
  priceMonthly: string;
  priceYearly: string;
  hasDiscount: boolean;
  installmentYearly?: string;
  discountText?: string;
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
    installmentYearly: "12x R$ 49,90",
  },
  coupons: {
    "AGORA40": {
      monthly: "https://checkout.applyfy.com.br/checkout/cmrjfn9730jr901olwnzyqr8p?offer=K6IXWWQ",
      yearly: "https://checkout.applyfy.com.br/checkout/cmrjfn9730jr901olwnzyqr8p?offer=OO947ZE",
      priceMonthly: "145,00",
      priceYearly: "197,00",
      hasDiscount: true,
      installmentYearly: "12x 20,99",
      discountText: "CUPOM APLICADO -40% OFF"
    },
    "DESCONTO20": {
      monthly: "#link-mensal-cupom2",
      yearly: "#link-vitalicio-cupom2",
      priceMonthly: "145,00",
      priceYearly: "197,00",
      hasDiscount: true,
      installmentYearly: "12x 20,99",
      discountText: "CUPOM APLICADO - DESCONTO EXCLUSIVO"
    },
    "PRESENTCOPA": {
      monthly: "https://checkout.applyfy.com.br/checkout/cmrmjhw9a0k3001pq2mwbr436?offer=4C8P2PM",
      yearly: "https://checkout.applyfy.com.br/checkout/cmrmjhw9a0k3001pq2mwbr436?offer=FRH8DCM",
      priceMonthly: "167,00",
      priceYearly: "227,00",
      hasDiscount: true,
      installmentYearly: "12x 24,19",
      discountText: "CUPOM APLICADO - DESCONTO ESPECIAL"
    }
  }
};
