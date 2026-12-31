import { ADDRESS, EMAIL, FAQS, PACKAGES, SIZES, SOCIALS, type Package } from "@/lib/site";

type CatalogOffer = {
  "@type": "Offer" | "AggregateOffer";
  name: string;
  description: string;
  url: string;
  priceCurrency: string;
  availability: string;
  price?: string;
  lowPrice?: string;
  highPrice?: string;
  offerCount?: number;
};

function catalogOffers(pkg: Package): CatalogOffer[] {
  const base = {
    description: pkg.blurb,
    url: pkg.bookUrl,
    priceCurrency: "USD",
    availability: "https://schema.org/InStock",
  };

  if (pkg.id !== "refresh") {
    return [
      {
        "@type": "Offer" as const,
        name: pkg.name,
        ...base,
        price: String(pkg.prices.small),
      },
    ];
  }

  return [
    {
      "@type": "AggregateOffer" as const,
      name: pkg.name,
      ...base,
      lowPrice: String(pkg.prices.small),
      highPrice: String(pkg.prices.xl),
      offerCount: SIZES.length,
    },
    ...SIZES.map((size) => ({
      "@type": "Offer" as const,
      name: size.label,
      ...base,
      price: String(pkg.prices[size.key]),
    })),
  ];
}

const SITE = "https://rhinoridesllc.com";
const ORG_ID = `${SITE}/#organization`;
const BUSINESS_ID = `${SITE}/#business`;
const WEBSITE_ID = `${SITE}/#website`;

const sameAs = SOCIALS.map((link) => link.href);

const address = {
  "@type": "PostalAddress",
  streetAddress: ADDRESS.street,
  addressLocality: ADDRESS.city,
  addressRegion: ADDRESS.region,
  postalCode: ADDRESS.postal,
  addressCountry: "US",
};

const contactPoint = {
  "@type": "ContactPoint",
  telephone: "+1-757-276-1298",
  email: EMAIL,
  contactType: "customer service",
  availableLanguage: "English",
  areaServed: "US",
};

export const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: "Rhino Rides LLC",
      legalName: "Rhino Rides LLC",
      url: `${SITE}/`,
      logo: `${SITE}/brand/logo-og.png`,
      image: `${SITE}/brand/logo-og.png`,
      email: EMAIL,
      telephone: "+1-757-276-1298",
      address,
      contactPoint,
      sameAs,
    },
    {
      "@type": "LocalBusiness",
      "@id": BUSINESS_ID,
      additionalType: "https://schema.org/AutomotiveBusiness",
      name: "Rhino Rides Mobile Auto Detailing and Ceramic Coating",
      description:
        "Veteran-owned mobile auto detailing and ceramic coating in Chesapeake, Virginia. We come to homes and job sites across Hampton Roads.",
      image: `${SITE}/brand/logo-og.png`,
      url: `${SITE}/`,
      telephone: "+1-757-276-1298",
      email: EMAIL,
      priceRange: "$$",
      address,
      contactPoint,
      parentOrganization: { "@id": ORG_ID },
      sameAs,
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          opens: "08:00",
          closes: "20:00",
          description: "Calls and messages",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Saturday", "Sunday"],
          opens: "08:00",
          closes: "20:00",
          description: "Detailing appointments",
        },
      ],
      areaServed: [
        { "@type": "City", name: "Chesapeake" },
        { "@type": "City", name: "Virginia Beach" },
        { "@type": "City", name: "Norfolk" },
        { "@type": "City", name: "Portsmouth" },
        { "@type": "City", name: "Hampton" },
        { "@type": "City", name: "Suffolk" },
        { "@type": "AdministrativeArea", name: "North Carolina" },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Detailing packages",
        itemListElement: PACKAGES.flatMap((pkg) => catalogOffers(pkg)),
      },
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: `${SITE}/`,
      name: "Rhino Rides",
      description: "Mobile auto detailing and ceramic coating in Chesapeake, VA.",
      publisher: { "@id": ORG_ID },
      inLanguage: "en-US",
    },
    {
      "@type": "WebPage",
      "@id": `${SITE}/#webpage`,
      url: `${SITE}/`,
      name: "Mobile Auto Detailing & Ceramic Coating in Chesapeake, VA",
      description:
        "Rhino Rides Mobile Auto Detailing and Ceramic Coating in Chesapeake, VA. Calls every day, 8 am-8 pm. Detailing Saturday & Sunday, 8 am-8 pm.",
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": BUSINESS_ID },
      primaryImageOfPage: `${SITE}/media/cybertruck.jpg`,
      inLanguage: "en-US",
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE}/#faq`,
      url: `${SITE}/#faq`,
      isPartOf: { "@id": WEBSITE_ID },
      mainEntity: FAQS.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
    {
      "@type": "ContactPage",
      "@id": `${SITE}/contact#webpage`,
      url: `${SITE}/contact`,
      name: "Contact Rhino Rides",
      about: { "@id": BUSINESS_ID },
    },
    {
      "@type": "AboutPage",
      "@id": `${SITE}/about#webpage`,
      url: `${SITE}/about`,
      name: "About Rhino Rides",
      about: { "@id": BUSINESS_ID },
    },
  ],
};

const sharedGraph = localBusinessJsonLd["@graph"].slice(0, 3);

const PAGE_WEBPAGES: Record<string, { url: string; name: string }> = {
  "/terms": { url: `${SITE}/terms`, name: "Terms of Service | Rhino Rides" },
  "/policies": { url: `${SITE}/policies`, name: "Policies | Rhino Rides" },
  "/policies/booking-cancellation": {
    url: `${SITE}/policies/booking-cancellation`,
    name: "Booking & Cancellation Policy | Rhino Rides",
  },
  "/policies/service-satisfaction": {
    url: `${SITE}/policies/service-satisfaction`,
    name: "Service & Satisfaction Policy | Rhino Rides",
  },
  "/policies/ceramic-coating": {
    url: `${SITE}/policies/ceramic-coating`,
    name: "Ceramic Coating Warranty & Aftercare | Rhino Rides",
  },
  "/policies/privacy": { url: `${SITE}/policies/privacy`, name: "Privacy Policy | Rhino Rides" },
};

function pagePath(pathname: string) {
  const path = pathname.split("?")[0] || "/";
  if (path.length > 1) return path.replace(/\/+$/, "");
  return "/";
}

export function jsonLdForPath(pathname: string, notFound = false) {
  if (notFound) {
    return { "@context": "https://schema.org", "@graph": sharedGraph };
  }

  const path = pagePath(pathname);
  if (path === "/") {
    return {
      "@context": "https://schema.org",
      "@graph": localBusinessJsonLd["@graph"].slice(0, 5),
    };
  }

  if (path === "/contact") {
    return {
      "@context": "https://schema.org",
      "@graph": [...sharedGraph, localBusinessJsonLd["@graph"][5]],
    };
  }

  if (path === "/about") {
    return {
      "@context": "https://schema.org",
      "@graph": [...sharedGraph, localBusinessJsonLd["@graph"][6]],
    };
  }

  const page = PAGE_WEBPAGES[path];
  if (!page) {
    return { "@context": "https://schema.org", "@graph": sharedGraph };
  }

  return {
    "@context": "https://schema.org",
    "@graph": [
      ...sharedGraph,
      {
        "@type": "WebPage",
        "@id": `${page.url}#webpage`,
        url: page.url,
        name: page.name,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": BUSINESS_ID },
        inLanguage: "en-US",
      },
    ],
  };
}
