/**
 * Site Configuration
 * Centralized site metadata, navigation, and global configuration
 */

export const SITE_CONFIG = {
  title: 'NayePankh Foundation - GOVT. REG. NGO',
  description: 'NayePankh Foundation is a UP Government registered 80G & 12A NGO dedicated to uplifting underprivileged people through education, healthcare, and community support.',
  shortName: 'NayePankh',
  language: 'en',
  locale: 'en-IN',
  
  // URLs
  siteUrl: 'https://nayepankh.com',
  socialMediaUrl: {
    facebook: 'https://facebook.com/nayepankhfoundation',
    instagram: 'https://instagram.com/nayepankhfoundation',
    twitter: 'https://twitter.com/nayepankh',
    linkedin: 'https://linkedin.com/company/nayepankh',
    youtube: 'https://youtube.com/@nayepankhfoundation',
  },

  // Contact Information
  contact: {
    email: 'contact@nayepankh.com',
    phone: '+91-8318500748',
    address: 'Kanpur, UP, India',
  },

  // Organization Info
  organization: {
    name: 'NayePankh Foundation',
    tagline: 'Think global, Act local.',
    mission: 'To empower underprivileged communities through education, healthcare, and sustainable development.',
    registrationNumbers: {
      govtReg: 'UP Government Registered',
      section80G: '80G Registered',
      section12A: '12A Registered',
    },
    founderName: 'Prashant Shukla',
    founderTitle: 'Founder & President',
  },

  // Navigation Menu
  navigation: [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about-us' },
    { label: 'Our Certificates', href: '/our-certificates' },
    { label: 'Our Team', href: '/team' },
    { label: 'Donate', href: '/donate' },
    { label: 'Contact Us', href: '/contact-us' },
  ],

  // Footer Links
  footerLinks: {
    legal: [
      { label: 'Terms and Conditions', href: '/terms-and-conditions' },
      { label: 'Privacy Policy', href: '/privacy-policy' },
      { label: 'Cancellation and Refund', href: '/cancellation-and-refund' },
      { label: 'Shipping and Exchange', href: '/shipping-and-exchange' },
    ],
  },

  // SEO
  seo: {
    ogImage: '/og-image.png',
    twitterHandle: '@nayepankh',
  },

  // Donations Configuration
  donations: {
    enabled: true,
    defaultAmount: 500, // In INR
    suggestedAmounts: [100, 500, 1000, 5000, 10000],
    paymentMethods: ['card', 'upi', 'netbanking'],
  },

  // Email Templates
  emails: {
    from: 'noreply@nayepankh.com',
    replyTo: 'contact@nayepankh.com',
  },

  // Analytics (optional)
  analytics: {
    googleAnalyticsId: process.env.PUBLIC_GOOGLE_ANALYTICS_ID || '',
    hotjarId: process.env.PUBLIC_HOTJAR_ID || '',
  },
} as const;

export type SiteConfig = typeof SITE_CONFIG;
