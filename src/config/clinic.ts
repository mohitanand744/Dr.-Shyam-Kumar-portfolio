/**
 * Single source of truth for the clinic's business details.
 * Used by the page, SEO metadata, JSON-LD, sitemap and booking form.
 * Update these values (especially `hours` and `mapQuery`) before going live.
 */
export const clinic = {
  name: "Ortho Neuro Physiotherapy Clinic & Rehabilitation",
  shortName: "Ortho Neuro Physio",
  /**
   * Public address of the site, used for canonical links, the sitemap, link previews and JSON-LD.
   * Set at build time in next.config.ts: NEXT_PUBLIC_SITE_URL if given, else Netlify's own URL, else the fallback there.
   */
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL as string,
  phone: "+91 73689 35837",
  phoneRaw: "+917368935837",
  phone2: "+91 77818 19787",
  phone2Raw: "+917781819787",
  email: "orthoneurorehabphysiotherapy@gmail.com",
  /** Booking requests are emailed here through FormSubmit. */
  bookingEndpoint: "https://formsubmit.co/ajax/orthoneurorehabphysiotherapy@gmail.com",
  address: {
    street: "Opposite South Gate of Sadar Hospital, Beside Durga Mandir, Bata Gali",
    locality: "Sitamarhi",
    region: "Bihar",
    postalCode: "843302",
    country: "IN",
  },
  /** Search text for the embedded Google Map and the "Get directions" link. */
  mapQuery: "Sadar Hospital, Sitamarhi, Bihar 843302",
  /** Opening hours in schema.org format (24h). Open every day. */
  hours: [
    { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "08:00", closes: "20:00" },
  ],
  themeColor: "#1f4439",
} as const;

export const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(clinic.mapQuery)}&output=embed`;
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(clinic.mapQuery)}`;
export const whatsappUrl = (message?: string) =>
  `https://wa.me/${clinic.phoneRaw.replace(/\D/g, "")}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
