// Initial page copy. Part 2 moves this into the admin dashboard so the owner can edit it.
// Draft wording only — the store owner must review and confirm all policy terms.
export type ContentPage = { title: string; intro: string; sections: { h: string; p: string[] }[] };

export const pages = {
  about: {
    title: "About YANA BOUTIQUE",
    intro: "YANA BOUTIQUE brings together women's clothing and jewellery chosen for grace, comfort and celebration.",
    sections: [
      { h: "Our story", p: ["We started YANA BOUTIQUE with a simple wish: to make it easy to find beautiful outfits and jewellery that feel special, whether for a wedding, a festival or an ordinary day made a little brighter."] },
      { h: "What we offer", p: ["Sarees, suits, lehengas, kurtis, co-ord sets and western wear, alongside earrings, necklaces, complete sets, bangles, rings and bridal jewellery."] },
      { h: "Our promise", p: ["We describe every piece honestly, photograph it carefully and pack every order with care."] },
    ],
  },
  "privacy-policy": {
    title: "Privacy Policy",
    intro: "This policy explains what information we collect when you shop with YANA BOUTIQUE and how we use it.",
    sections: [
      { h: "Information we collect", p: ["Details you give us when you place an order or create an account, such as your name, email, mobile number and delivery address.", "Basic technical information needed for the website to work, such as items saved in your bag."] },
      { h: "How we use it", p: ["To process and deliver your orders, verify payments, respond to your questions and, if you subscribe, send you our newsletter."] },
      { h: "Sharing", p: ["We share delivery details only with the courier partners needed to deliver your order. We do not sell your personal information."] },
      { h: "Your choices", p: ["You can ask us to update or delete your account information, and you can unsubscribe from emails at any time."] },
    ],
  },
  terms: {
    title: "Terms & Conditions",
    intro: "By using this website and placing an order, you agree to the following terms.",
    sections: [
      { h: "Products & pricing", p: ["We try to show colours and details accurately; slight variations may occur due to lighting and screens. Prices are in Indian Rupees and are confirmed at checkout."] },
      { h: "Orders & payment", p: ["An order is confirmed only after your payment has been verified by our team. We may cancel an order if an item is unavailable or payment cannot be verified, in which case any amount paid is refunded."] },
      { h: "Use of the website", p: ["Content and images on this website belong to YANA BOUTIQUE and may not be reused without permission."] },
    ],
  },
  "shipping-policy": {
    title: "Shipping Policy",
    intro: "How and when your YANA BOUTIQUE order reaches you.",
    sections: [
      { h: "Processing", p: ["Orders are processed after payment verification. You will receive tracking details once your order ships."] },
      { h: "Delivery", p: ["Delivery times depend on your PIN code and will be shown at checkout once available."] },
      { h: "Shipping charges", p: ["Shipping charges, and any free-shipping offers, are shown in your bag and at checkout before you pay."] },
    ],
  },
  "refund-policy": {
    title: "Return & Refund Policy",
    intro: "We want you to love what you ordered. If something isn't right, here's how returns work.",
    sections: [
      { h: "Requesting a return", p: ["Submit a return request from the Returns page with your order number and reason. Our team will review it and share the next steps."] },
      { h: "Condition of items", p: ["Items should be unused, with original tags and packaging. Some items, such as earrings, may not be returnable for hygiene reasons; this will be stated on the product page."] },
      { h: "Refunds", p: ["Once a return is approved and received, your refund will be processed to your original payment method or as agreed with our team. Refund status is shown in your account."] },
      { h: "Cancellations", p: ["You can request a cancellation before your order ships. If payment was already made, the amount will be refunded."] },
    ],
  },
} satisfies Record<string, ContentPage>;
