export interface ServiceItem {
  number: string;
  name: string;
  description: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  category: string;
  title: string;
  summary: string;
  deliverables: string[];
  previewLabels: [string, string, string];
  col1Images: [string, string];
  col2Image: string;
}

export const BRAND_IDENTITY = {
  fullName: 'Pravjot Singh Deol',
  handle: '@ekpravjot',
  roles:
    'Entrepreneur | Business Coach | Leadership Consultant | Digital Growth Mentor | Content Creator',
  location: 'Rotorua, Bay of Plenty, New Zealand.',
  tagline: 'Building Skills. Empowering People. Creating Opportunities.',
  socials: [
    { platform: 'Instagram', value: '@ekpravjot' },
    { platform: 'YouTube', value: 'ekpravjot' },
    { platform: 'LinkedIn', value: 'Pravjot Singh Deol' },
    { platform: 'Linktree', value: 'Official Linktree Profile' },
  ],
};

export const HERO_PORTRAIT_URL =
  'https://up26.in/wp-content/uploads/2026/12/WhatsApp-Image-2026-12-03-at-11.14.26-PM_bg-removed.png';

export const ABOUT_DECOR_IMAGES = {
  moon: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png',
  objectBottomLeft:
    'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png',
  lego: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png',
  groupBottomRight:
    'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png',
};

export const MARQUEE_IMAGES: string[] = [
  'https://motionsites.ai/assets/hero-space-voyage-preview-eECLH3Yc.gif',
  'https://motionsites.ai/assets/hero-codenest-preview-Cgppc2qV.gif',
  'https://motionsites.ai/assets/hero-vex-ventures-preview-BczMFIiw.gif',
  'https://motionsites.ai/assets/hero-stellar-ai-v2-preview-DjvxjG3C.gif',
  'https://motionsites.ai/assets/hero-asme-preview-B_nGDnTP.gif',
  'https://motionsites.ai/assets/hero-transform-data-preview-Cx5OU29N.gif',
  'https://motionsites.ai/assets/hero-vitara-preview-Cjz2QYyU.gif',
  'https://motionsites.ai/assets/hero-terra-preview-BFjrCr7T.gif',
  'https://motionsites.ai/assets/hero-skyelite-preview-DHaZIgUv.gif',
  'https://motionsites.ai/assets/hero-aethera-preview-DknSlcTa.gif',
  'https://motionsites.ai/assets/hero-designpro-preview-D8c5_een.gif',
  'https://motionsites.ai/assets/hero-stellar-ai-preview-D3HL6bw1.gif',
  'https://motionsites.ai/assets/hero-xportfolio-preview-D4A8maiC.gif',
  'https://motionsites.ai/assets/hero-orbit-web3-preview-BXt4OttD.gif',
  'https://motionsites.ai/assets/hero-nexora-preview-cx5HmUgo.gif',
  'https://motionsites.ai/assets/hero-evr-ventures-preview-DZxeVFEX.gif',
  'https://motionsites.ai/assets/hero-planet-orbit-preview-DWAP8Z1P.gif',
  'https://motionsites.ai/assets/hero-new-era-preview-CocuDUm9.gif',
  'https://motionsites.ai/assets/hero-wealth-preview-B70idl_u.gif',
  'https://motionsites.ai/assets/hero-luminex-preview-CxOP7ce6.gif',
  'https://motionsites.ai/assets/hero-celestia-preview-0yO3jXO8.gif',
];

export const MARQUEE_ROW_1_LABELS: string[] = [
  'Entrepreneurial Journey',
  'Business Mindset',
  'Digital Entrepreneurship',
  'Business Growth',
  'Leadership & Vision',
  'Personal Development',
  'High-Income Skills',
  'Mentorship & Training',
  'Team Building',
  'Digital Opportunities',
  'My Vision & Mission',
];

export const MARQUEE_ROW_2_LABELS: string[] = [
  'Business Development',
  'Leadership Consulting',
  'Personal Branding',
  'Digital Skills',
  'Entrepreneurial Mindset',
  'Professional Growth',
  'Communication Skills',
  'Team Mentorship',
  'Work From Home Insights',
  'Future Opportunities',
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    number: '01',
    name: 'Business Mentorship',
    description:
      'Helping aspiring entrepreneurs understand business fundamentals, develop a growth mindset, explore opportunities, and take meaningful steps toward their business goals.',
  },
  {
    number: '02',
    name: 'High-Income Skills Development',
    description:
      'Encouraging individuals to learn valuable digital and professional skills, improve their capabilities, and explore new career and business opportunities.',
  },
  {
    number: '03',
    name: 'Leadership & Team Development',
    description:
      'Promoting leadership qualities, communication skills, teamwork, and the ability to motivate and support people toward shared goals.',
  },
  {
    number: '04',
    name: 'Personal Branding & Digital Growth',
    description:
      'Sharing knowledge about building a professional online presence, developing a personal brand, and creating valuable digital content.',
  },
  {
    number: '05',
    name: 'Personal Development & Mentorship',
    description:
      'Helping individuals strengthen their mindset, develop confidence, improve communication, and build habits that support long-term personal and professional growth.',
  },
];

export const PROJECTS_LIST: ProjectItem[] = [
  {
    id: 'entrepreneurial-journey',
    number: '01',
    category: 'Personal Project',
    title: 'My Entrepreneurial Journey',
    summary:
      'A look into my entrepreneurial journey, business experiences, personal development, and the lessons that continue to shape my vision.',
    deliverables: ['Entrepreneurship', 'Business Mindset', 'Personal Growth'],
    previewLabels: [
      'Entrepreneurial Journey Preview 1',
      'Entrepreneurial Journey Preview 2',
      'Entrepreneurial Journey Main Showcase',
    ],
    col1Images: [
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85',
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85',
    ],
    col2Image:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85',
  },
  {
    id: 'mentorship-and-training',
    number: '02',
    category: 'Personal Project',
    title: 'Mentorship & Training',
    summary:
      'Showcasing my passion for mentoring, training, and helping individuals develop valuable skills, confidence, and a growth-oriented mindset.',
    deliverables: ['High-Income Skills', 'Leadership Training', 'Team Mentorship'],
    previewLabels: [
      'Mentorship Preview 1',
      'Training Preview 2',
      'Mentorship Main Showcase',
    ],
    col1Images: [
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85',
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85',
    ],
    col2Image:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85',
  },
  {
    id: 'digital-growth-and-content',
    number: '03',
    category: 'Personal Brand',
    title: 'Digital Growth & Content',
    summary:
      'My digital presence, content creation journey, and insights around entrepreneurship, leadership, business development, and personal growth.',
    deliverables: ['Personal Branding', 'Content Creation', 'Digital Growth'],
    previewLabels: [
      'Digital Content Preview 1',
      'Personal Brand Preview 2',
      'Digital Growth Main Showcase',
    ],
    col1Images: [
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png&w=1280&q=85',
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png&w=1280&q=85',
    ],
    col2Image:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png&w=1280&q=85',
  },
];
