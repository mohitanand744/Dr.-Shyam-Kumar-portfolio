import { clinic } from "@/config/clinic";
import en from "@/locales/en.json";
import { SERVICE_KEYS, FAQ_COUNT, VISIBLE_DOCTORS } from "@/config/content";

/** JSON-LD for search engines: the clinic as a local medical business, its doctors, and the FAQ. */
export default function StructuredData() {
  const url = clinic.siteUrl;
  const faq = en.faq as Record<string, string>;
  const doctorText = en.team.doctors as Record<string, Record<string, string>>;
  // Doctors whose details are not filled in yet are left out.
  const doctors = VISIBLE_DOCTORS.filter((d) => !d.placeholder);
  const doctorRefs = doctors.map((d) => ({ "@id": `${url}/#doctor-${d.id}` }));

  const graph = [
    {
      "@type": ["Physiotherapy", "MedicalClinic"],
      "@id": `${url}/#clinic`,
      name: clinic.name,
      alternateName: clinic.shortName,
      url,
      logo: { "@type": "ImageObject", url: `${url}/images/logo.png` },
      image: [`${url}/opengraph-image`, `${url}/images/therapy_session.png`, `${url}/images/modern_equipment.jpg`],
      description: en.footer.description,
      telephone: clinic.phone,
      email: clinic.email,
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: clinic.phone,
          email: clinic.email,
          contactType: "appointments",
          areaServed: "IN",
          availableLanguage: ["English", "Hindi"],
        },
        {
          "@type": "ContactPoint",
          telephone: clinic.phone2,
          email: clinic.email,
          contactType: "appointments",
          areaServed: "IN",
          availableLanguage: ["English", "Hindi"],
        },
      ],
      isAcceptingNewPatients: true,
      knowsLanguage: ["en", "hi"],
      address: {
        "@type": "PostalAddress",
        ...(clinic.address.street ? { streetAddress: clinic.address.street } : {}),
        addressLocality: clinic.address.locality,
        addressRegion: clinic.address.region,
        postalCode: clinic.address.postalCode,
        addressCountry: clinic.address.country,
      },
      hasMap: `https://www.google.com/maps?q=${encodeURIComponent(clinic.mapQuery)}`,
      areaServed: { "@type": "City", name: clinic.address.locality },
      openingHoursSpecification: clinic.hours.map((h) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: h.days,
        opens: h.opens,
        closes: h.closes,
      })),
      medicalSpecialty: "Physiotherapy",
      availableService: SERVICE_KEYS.map((k) => ({
        "@type": "MedicalTherapy",
        name: (en.services as unknown as Record<string, { title: string }>)[k].title,
      })),
      employee: doctorRefs,
    },
    ...doctors.map((d) => ({
      "@type": "Person",
      "@id": `${url}/#doctor-${d.id}`,
      name: doctorText[d.id].name.replace(/\s*\(PT\)$/, ""),
      jobTitle: "Physiotherapist",
      ...(d.photo ? { image: `${url}${d.photo}` } : {}),
      worksFor: { "@id": `${url}/#clinic` },
      knowsLanguage: ["en", "hi"],
      ...(d.alumniOf ? { alumniOf: { "@type": "CollegeOrUniversity", name: d.alumniOf } } : {}),
      ...(d.interests.length ? { knowsAbout: d.interests.map((i) => doctorText[d.id][i]) } : {}),
      ...(d.quals[0]
        ? { hasCredential: { "@type": "EducationalOccupationalCredential", credentialCategory: "degree", name: doctorText[d.id][d.quals[0]] } }
        : {}),
    })),
    {
      "@type": "WebSite",
      "@id": `${url}/#website`,
      url,
      name: clinic.name,
      inLanguage: ["en-IN", "hi-IN"],
      publisher: { "@id": `${url}/#clinic` },
    },
    {
      "@type": "MedicalWebPage",
      "@id": `${url}/#webpage`,
      url,
      name: en.hero.headingKicker,
      isPartOf: { "@id": `${url}/#website` },
      about: { "@id": `${url}/#clinic` },
      primaryImageOfPage: `${url}/images/modern_equipment.jpg`,
      inLanguage: "en-IN",
      specialty: "Physiotherapy",
    },
    {
      "@type": "FAQPage",
      "@id": `${url}/#faq`,
      mainEntity: Array.from({ length: FAQ_COUNT }, (_, i) => ({
        "@type": "Question",
        name: faq[`q${i + 1}`],
        acceptedAnswer: { "@type": "Answer", text: faq[`a${i + 1}`] },
      })),
    },
  ];

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }) }}
    />
  );
}
