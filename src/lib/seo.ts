import { ADDRESS, EMAIL, GOOGLE_REVIEWS, PHONE_TEL, SOCIALS } from "@/lib/site";

export const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "AutoDetailing",
  name: "Rhino Rides Mobile Auto Detailing and Ceramic Coating",
  image: "https://rhinoridesllc.com/brand/logo-og.png",
  url: "https://rhinoridesllc.com/",
  telephone: PHONE_TEL.replace("tel:", ""),
  email: EMAIL,
  address: {
    "@type": "PostalAddress",
    streetAddress: ADDRESS.street,
    addressLocality: ADDRESS.city,
    addressRegion: ADDRESS.region,
    postalCode: ADDRESS.postal,
    addressCountry: "US",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Saturday", "Sunday"],
    opens: "08:00",
    closes: "20:00",
  },
  areaServed: [
    "Chesapeake",
    "Virginia Beach",
    "Norfolk",
    "Portsmouth",
    "Hampton",
    "Portions of North Carolina",
  ],
  sameAs: [GOOGLE_REVIEWS, ...SOCIALS.filter((link) => link.label !== "Google").map((link) => link.href)],
};
