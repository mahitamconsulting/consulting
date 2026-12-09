import { getGuideBySlug } from '../data/guides';

export const SITE_URL = 'https://mahitamconsulting.in';
export const WHATSAPP_NUMBER = '918428863860';

export function buildWhatsAppUrl(
  message = 'Hello MahiTam Car Consulting, I would like used car consultation guidance.'
) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const SERVICE_AREAS = [
  'Tiruppur',
  'Avinashi',
  'Palladam',
  'Dharapuram',
  'Udumalpet',
  'Kangeyam',
  'Pongalur',
  'Coimbatore',
  'Erode',
];

export const HOME_FAQS = [
  {
    q: 'Is MahiTam a used car dealership or an online consulting platform?',
    a: 'MahiTam is an independent online used car consulting platform—not a car dealership. We provide unbiased buying recommendations, comparisons, documentation checks, and selling guidance tailored to your budget and usage.',
  },
  {
    q: 'Which areas in Tamil Nadu does MahiTam serve?',
    a: 'Our primary focus is Tiruppur and nearby towns including Avinashi, Palladam, Dharapuram, Udumalpet, Kangeyam, Pongalur, Coimbatore, and Erode, while offering online car consultation across Tamil Nadu and India.',
  },
  {
    q: 'How does an online used car consultation with MahiTam work?',
    a: 'You share your budget, driving pattern, and requirements via our contact form, phone, or WhatsApp. We help you shortlist suitable models, compare petrol/diesel/CNG/hybrid options, evaluate shortlisted cars, and verify documents before you pay an advance.',
  },
  {
    q: 'Does MahiTam help verify used car documents and coordinate inspections?',
    a: 'Yes. We guide you on checking RC details, owner count, insurance validity, PUC, fitness certificate (FC) where applicable, and loan hypothecation status, and help coordinate pre-purchase vehicle inspections.',
  },
];

export const ROUTE_SEO = {
  '/': {
    title: 'MahiTam – Used Car Consultant in Tiruppur',
    description:
      'Looking to buy a second hand car in Tiruppur? MahiTam offers online used car buying guidance, vehicle comparisons and consultation across Tiruppur and nearby areas.',
    ogType: 'website',
    breadcrumbs: [{ name: 'Home', url: `${SITE_URL}/` }],
    service: {
      name: 'Online Used Car Consulting in Tiruppur',
      serviceType: 'Automotive Buying & Selling Consultation',
      description:
        'Independent online used car buying guidance, budget-based vehicle comparisons, document verification assistance, inspection coordination, and selling support for Tiruppur and Tamil Nadu.',
    },
    faqs: HOME_FAQS,
  },
  '/buy': {
    title: 'Used Car Buying Assistance in Tiruppur | MahiTam',
    description:
      'Planning to buy a second hand car? Get personalized used car recommendations, budget-based comparisons and buying guidance from MahiTam.',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', url: `${SITE_URL}/` },
      { name: 'Buy a Car', url: `${SITE_URL}/buy` },
    ],
    service: {
      name: 'Used Car Buying Assistance in Tiruppur',
      serviceType: 'Used Car Buying Guidance',
      description:
        'Personalized used car recommendations, budget filtering, fuel selection advice, and buyer enquiry support across Tiruppur and Tamil Nadu.',
    },
  },
  '/sell': {
    title: 'Used Car Selling Assistance in Tiruppur | MahiTam',
    description:
      'Planning to sell your used car? Get guidance on car resale value, vehicle details and the selling process with MahiTam.',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', url: `${SITE_URL}/` },
      { name: 'Sell Your Car', url: `${SITE_URL}/sell` },
    ],
    service: {
      name: 'Used Car Selling Assistance in Tiruppur',
      serviceType: 'Used Car Selling Guidance',
      description:
        'Structured car selling assistance covering resale value clarity, RC/insurance/FC documentation preparation, and genuine buyer connections.',
    },
  },
  '/used-car-consultation': {
    title: 'Online Used Car Consultation | MahiTam',
    description:
      'Get online used car consultation from MahiTam. Receive personalized vehicle recommendations, buying advice and second hand car comparisons.',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', url: `${SITE_URL}/` },
      { name: 'Online Consultation', url: `${SITE_URL}/used-car-consultation` },
    ],
    service: {
      name: 'Online Used Car Consultation',
      serviceType: 'Online Car Buying Advisory',
      description:
        'One-on-one online consultation for used car shortlisting, valuation context, paperwork review, and inspection coordination in Tiruppur and across Tamil Nadu.',
    },
  },
  '/car-comparison': {
    title: 'Compare Used Cars Before Buying | MahiTam',
    description:
      'Compare second hand cars based on budget, fuel type, model and features. Make an informed used car buying decision with MahiTam.',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', url: `${SITE_URL}/` },
      { name: 'Car Comparison', url: `${SITE_URL}/car-comparison` },
    ],
    service: {
      name: 'Used Car & Fuel Comparison Guidance',
      serviceType: 'Vehicle Comparison Advisory',
      description:
        'Side-by-side comparison of petrol, diesel, CNG, hybrid, and electric options along with new vs used car ownership trade-offs.',
    },
  },
  '/vehicle-inspection': {
    title: 'Used Car Inspection Assistance | MahiTam',
    description:
      'Need help checking a used car before buying? MahiTam helps coordinate vehicle inspection and provides guidance on evaluating your shortlisted car.',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', url: `${SITE_URL}/` },
      { name: 'Vehicle Inspection', url: `${SITE_URL}/vehicle-inspection` },
    ],
    service: {
      name: 'Used Car Inspection Assistance',
      serviceType: 'Pre-Purchase Inspection Coordination',
      description:
        'Pre-purchase inspection coordination and evaluation guidance covering body panels, mechanical health, road test checks, and vehicle paperwork.',
    },
  },
  '/how-it-works': {
    title: 'How MahiTam Used Car Consulting Works',
    description:
      'Discover how MahiTam helps you shortlist, compare and evaluate used cars through a simple online car buying consultation process.',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', url: `${SITE_URL}/` },
      { name: 'How It Works', url: `${SITE_URL}/how-it-works` },
    ],
  },
  '/about': {
    title: 'About MahiTam | Used Car Consulting Platform',
    description:
      'Learn about MahiTam, an online used car consulting platform helping customers make informed decisions through personalized car buying guidance.',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', url: `${SITE_URL}/` },
      { name: 'About Us', url: `${SITE_URL}/about` },
    ],
  },
  '/guides': {
    title: 'Used Car Buying Tips and Guides | MahiTam',
    description:
      'Explore used car buying tips, second hand car comparisons, inspection checklists and practical advice to make smarter car buying decisions.',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', url: `${SITE_URL}/` },
      { name: 'Car Guides', url: `${SITE_URL}/guides` },
    ],
  },
  '/contact': {
    title: 'Contact MahiTam | Used Car Consultation Tiruppur',
    description:
      'Connect with MahiTam for online used car consultation, vehicle comparisons and buying assistance across Tiruppur and Tamil Nadu.',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', url: `${SITE_URL}/` },
      { name: 'Contact', url: `${SITE_URL}/contact` },
    ],
  },
};

export function normalizePathname(pathname) {
  if (!pathname || pathname === '/') return '/';
  return pathname.replace(/\/+$/, '') || '/';
}

export function resolveSeoForPath(rawPathname) {
  const pathname = normalizePathname(rawPathname);

  if (pathname.startsWith('/admin')) {
    return {
      title: 'MahiTam Portal',
      description: 'MahiTam administrative portal.',
      robots: 'noindex, nofollow',
      ogType: 'website',
      canonical: `${SITE_URL}${pathname}`,
      breadcrumbs: [],
      article: null,
      service: null,
      faqs: null,
    };
  }

  if (pathname.startsWith('/guides/')) {
    const slug = pathname.replace('/guides/', '');
    const guide = getGuideBySlug(slug);
    if (guide) {
      return {
        title: guide.metaTitle,
        description: guide.description,
        robots: 'index, follow',
        ogType: 'article',
        canonical: `${SITE_URL}/guides/${guide.slug}`,
        breadcrumbs: [
          { name: 'Home', url: `${SITE_URL}/` },
          { name: 'Car Guides', url: `${SITE_URL}/guides` },
          { name: guide.title, url: `${SITE_URL}/guides/${guide.slug}` },
        ],
        article: guide,
        service: null,
        faqs: null,
      };
    }
  }

  if (pathname.startsWith('/cars/')) {
    return {
      title: 'Vehicle Details & Buyer Enquiry | MahiTam Car Consulting',
      description:
        'Review vehicle specifications, fuel type, and validity details on MahiTam Car Consulting and submit a direct buyer enquiry.',
      robots: 'index, follow',
      ogType: 'website',
      canonical: `${SITE_URL}${pathname}`,
      breadcrumbs: [
        { name: 'Home', url: `${SITE_URL}/` },
        { name: 'Buy a Car', url: `${SITE_URL}/buy` },
        { name: 'Vehicle Details', url: `${SITE_URL}${pathname}` },
      ],
      article: null,
      service: null,
      faqs: null,
    };
  }

  const matched = ROUTE_SEO[pathname];
  if (matched) {
    return {
      ...matched,
      robots: 'index, follow',
      ogType: matched.ogType || 'website',
      canonical: `${SITE_URL}${pathname === '/' ? '/' : pathname}`,
      article: null,
      service: matched.service || null,
      faqs: matched.faqs || null,
    };
  }

  return {
    title: 'Page Not Found | MahiTam Car Consulting',
    description: 'The page you requested could not be found on MahiTam Car Consulting.',
    robots: 'noindex, follow',
    ogType: 'website',
    canonical: `${SITE_URL}${pathname}`,
    breadcrumbs: [{ name: 'Home', url: `${SITE_URL}/` }],
    article: null,
    service: null,
    faqs: null,
  };
}

export function buildStructuredDataGraph(seo) {
  const graph = [];

  if (seo.breadcrumbs && seo.breadcrumbs.length > 0) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: seo.breadcrumbs.map((b, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: b.name,
        item: b.url,
      })),
    });
  }

  if (seo.service) {
    graph.push({
      '@type': 'Service',
      name: seo.service.name,
      serviceType: seo.service.serviceType,
      description: seo.service.description,
      url: seo.canonical,
      provider: {
        '@id': `${SITE_URL}/#organization`,
      },
      areaServed: [...SERVICE_AREAS, 'Tamil Nadu', 'India'],
    });
  }

  if (seo.faqs && seo.faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: seo.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.a,
        },
      })),
    });
  }

  if (seo.article) {
    graph.push({
      '@type': 'Article',
      headline: seo.article.title,
      description: seo.article.description,
      datePublished: seo.article.publishedAt,
      dateModified: seo.article.updatedAt || seo.article.publishedAt,
      author: {
        '@type': 'Organization',
        name: seo.article.author || 'MahiTam Editorial Team',
      },
      publisher: {
        '@id': `${SITE_URL}/#organization`,
      },
      image: `${SITE_URL}/mahitam-logo.jpg`,
      mainEntityOfPage: seo.canonical,
    });
  }

  return graph;
}
