import { getGuideBySlug } from '../data/guides';

export const SITE_URL = 'https://mahitamconsulting.in';

export const ROUTE_SEO = {
  '/': {
    title: 'MahiTam – Car Buying Consultant & Car Selling Assistance India',
    description:
      'Looking to buy or sell a car? MahiTam provides personalized car buying guidance, used car comparisons, vehicle inspection coordination and car selling assistance in India.',
    breadcrumbs: [{ name: 'Home', url: `${SITE_URL}/` }],
  },
  '/buy': {
    title: 'Buy a Car | Verified Listings & Car Buying Assistance India | MahiTam',
    description:
      'Browse available and sold cars on MahiTam Car Consulting. Filter by car name, fuel type, and budget range across India and Tamil Nadu.',
    breadcrumbs: [
      { name: 'Home', url: `${SITE_URL}/` },
      { name: 'Buy a Car', url: `${SITE_URL}/buy` },
    ],
  },
  '/sell': {
    title: 'Sell Your Car | Car Selling Assistance India | MahiTam',
    description:
      'Submit your vehicle details, RC book photo, and validity documents to MahiTam for transparent car selling assistance and genuine buyer connections.',
    breadcrumbs: [
      { name: 'Home', url: `${SITE_URL}/` },
      { name: 'Sell Your Car', url: `${SITE_URL}/sell` },
    ],
  },
  '/used-car-consultation': {
    title: 'Used Car Consultation & Inspection Coordination | Coimbatore & India | MahiTam',
    description:
      'Independent used car buying consultant for Coimbatore, Chennai, Tamil Nadu, and across India. Get pre-owned evaluation, paperwork checks, and inspection coordination.',
    breadcrumbs: [
      { name: 'Home', url: `${SITE_URL}/` },
      { name: 'Used Car Consultation', url: `${SITE_URL}/used-car-consultation` },
    ],
  },
  '/car-comparison': {
    title: 'Car Comparison: Petrol vs Diesel, New vs Used Cars | MahiTam',
    description:
      'Compare new vs used cars and petrol vs diesel vs CNG vs hybrid options in India with unbiased guidance from MahiTam Car Consulting.',
    breadcrumbs: [
      { name: 'Home', url: `${SITE_URL}/` },
      { name: 'Car Comparison', url: `${SITE_URL}/car-comparison` },
    ],
  },
  '/about': {
    title: 'About Us | Independent Car Consultant India | MahiTam',
    description:
      'Founded in 2026 in India, MahiTam Car Consulting is an independent automotive consulting brand focused on transparent, customer-first car buying and selling guidance.',
    breadcrumbs: [
      { name: 'Home', url: `${SITE_URL}/` },
      { name: 'About Us', url: `${SITE_URL}/about` },
    ],
  },
  '/guides': {
    title: 'Car Buying & Selling Guides India | MahiTam Blog',
    description:
      'Practical car buying checklists, fuel comparisons, resale value tips, and best car guides for India from MahiTam Car Consulting.',
    breadcrumbs: [
      { name: 'Home', url: `${SITE_URL}/` },
      { name: 'Car Guides', url: `${SITE_URL}/guides` },
    ],
  },
  '/contact': {
    title: 'Contact Us | Online Car Consultation Tamil Nadu & India | MahiTam',
    description:
      'Contact MahiTam Car Consulting for personalized car buying consultation, used car advice in Tamil Nadu & India, or selling support.',
    breadcrumbs: [
      { name: 'Home', url: `${SITE_URL}/` },
      { name: 'Contact', url: `${SITE_URL}/contact` },
    ],
  },
};

export function resolveSeoForPath(pathname) {
  if (pathname.startsWith('/admin')) {
    return {
      title: 'MahiTam Portal',
      description: 'MahiTam administrative portal.',
      robots: 'noindex, nofollow',
      canonical: `${SITE_URL}${pathname}`,
      breadcrumbs: [],
      article: null,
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
        canonical: `${SITE_URL}/guides/${guide.slug}`,
        breadcrumbs: [
          { name: 'Home', url: `${SITE_URL}/` },
          { name: 'Car Guides', url: `${SITE_URL}/guides` },
          { name: guide.title, url: `${SITE_URL}/guides/${guide.slug}` },
        ],
        article: guide,
      };
    }
  }

  if (pathname.startsWith('/cars/')) {
    return {
      title: 'Vehicle Details & Buyer Enquiry | MahiTam Car Consulting',
      description:
        'Review vehicle specifications, fuel type, and validity details on MahiTam Car Consulting and submit a direct buyer enquiry.',
      robots: 'index, follow',
      canonical: `${SITE_URL}${pathname}`,
      breadcrumbs: [
        { name: 'Home', url: `${SITE_URL}/` },
        { name: 'Buy a Car', url: `${SITE_URL}/buy` },
        { name: 'Vehicle Details', url: `${SITE_URL}${pathname}` },
      ],
      article: null,
    };
  }

  const matched = ROUTE_SEO[pathname];
  if (matched) {
    return {
      ...matched,
      robots: 'index, follow',
      canonical: `${SITE_URL}${pathname}`,
      article: null,
    };
  }

  return {
    title: 'Page Not Found | MahiTam Car Consulting',
    description: 'The page you requested could not be found on MahiTam Car Consulting.',
    robots: 'noindex, follow',
    canonical: `${SITE_URL}${pathname}`,
    breadcrumbs: [{ name: 'Home', url: `${SITE_URL}/` }],
    article: null,
  };
}
