import logo from "@/assets/yana-boutique-logo.png.asset.json";

// Store settings. Initial values only — Part 2 loads these from the admin Store Settings.
export const storeSettings = {
  name: "YANA BOUTIQUE",
  logoUrl: logo.url,
  announcement: "Handpicked clothing & jewellery — new arrivals every week",
  currency: "INR",
  // Shipping rules are placeholders until the owner sets them in the admin panel.
  shipping: { flatRate: 99, freeAbove: 1999 },
  upi: { qrImageUrl: null as string | null, upiId: null as string | null },
  // Official contact details are added in Part 2 (footer only).
  contact: { headOffice: "Ward No. 18, Bazariya Mohalla, Prosesan Road, Ashoknagar, Madhya Pradesh, India - 473331", branchOffice: "D/o Ashok Nagariya, Mandi Road, Bhonti, Pichhore, Madhya Pradesh.", phone: "9074695612", alternatePhone: "9238343066", email: "bhartigupta620@gmail.com" },
  description: "Clothing & jewellery, chosen with love for every celebration.",
  social: {} as Record<string,string>,
};
