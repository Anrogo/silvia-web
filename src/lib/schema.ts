import { site, isPending } from './site';

// Only emit structured data fields that already have real values
const clean = <T extends Record<string, unknown>>(obj: T) =>
  Object.fromEntries(
    Object.entries(obj).filter(([, v]) => v !== undefined && !(typeof v === 'string' && isPending(v))),
  );

export const businessSchema = (siteUrl: URL) => {
  const { location, contact, brand } = site;
  const personId = new URL('/#silvia-ferrer', siteUrl).href;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      clean({
        '@type': 'MedicalBusiness',
        '@id': new URL('/#consulta', siteUrl).href,
        name: `${brand.name} · ${brand.tagline}`,
        description: 'Psicóloga general sanitaria en Granada y online. Terapia cognitivo-conductual para ansiedad, autoestima, depresión, duelo, trauma, terapia de pareja y más.',
        url: siteUrl.href,
        telephone: contact.phone,
        priceRange: `${site.pricing.individual.price} - ${site.pricing.couple.price}`,
        areaServed: [{ '@type': 'City', name: 'Granada' }, { '@type': 'Country', name: 'España' }],
        address: isPending(location.street)
          ? { '@type': 'PostalAddress', addressLocality: location.city, addressRegion: location.region, addressCountry: 'ES' }
          : {
              '@type': 'PostalAddress',
              streetAddress: location.street,
              postalCode: location.postalCode,
              addressLocality: location.city,
              addressRegion: location.region,
              addressCountry: 'ES',
            },
        founder: { '@id': personId },
        sameAs: [contact.doctoraliaUrl].filter((u) => !isPending(u)),
      }),
      clean({
        '@type': 'Person',
        '@id': personId,
        name: brand.fullName.includes('[PENDIENTE') ? brand.name : brand.fullName,
        jobTitle: brand.jobTitle,
        worksFor: { '@id': new URL('/#consulta', siteUrl).href },
        knowsAbout: ['Terapia cognitivo-conductual', 'Ansiedad', 'Terapia de pareja', 'Autoestima', 'Duelo'],
        memberOf: { '@type': 'Organization', name: brand.college },
      }),
    ],
  };
};

export const breadcrumbSchema = (siteUrl: URL, crumbs: { href: string; label: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [{ href: '/', label: 'Inicio' }, ...crumbs].map((c, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: c.label,
    item: new URL(c.href, siteUrl).href,
  })),
});

export const faqSchema = (items: { question: string; answer: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items
    .filter((item) => !isPending(item.answer))
    .map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
});
