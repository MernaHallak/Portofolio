export type ProjectImage = {
  src: string;
  alt?: string;
  caption?: string;
};

export type Project = {
  slug: string;
  title: string;
  legacyId?: string;
  category?: string;
  platform?: string;
  language?: string;
  location?: string;
  summary?: string;
  description?: string;
  overview?: string;
  role?: string;
  date?: string;
  year?: string;
  status?: string;
  tools?: readonly string[];
  tags?: readonly string[];
  features?: readonly string[];
  images?: readonly ProjectImage[];
  liveUrl?: string;
  githubUrl?: string;
  visible?: boolean;
  featured?: boolean;
  archived?: boolean;
  order?: number;
};

export const projects: readonly Project[] = [
  {
    slug: 'pixel-store',
    visible: true,
    title: 'Pixel Store',
    category: 'Full-Stack Electronics Platform',
    platform: 'Responsive Web Application',
    language: 'Arabic (RTL) / English (LTR)',
    summary:
      'Pixel Store is a bilingual full-stack electronics platform built with Next.js, featuring searchable product catalogs, advanced filtering, customer inquiries, a custom serverless API, PostgreSQL integration, and secure administrative management.',
    overview: `Pixel Store is a full-stack electronics retail platform developed for a real client.

Built with Next.js, React, and TypeScript, it provides a responsive bilingual storefront supporting Arabic RTL and English LTR experiences. Customers can explore electronics, browse categories, search and filter products, view detailed specifications, check availability and pricing, and submit product inquiries.

A custom serverless API layer handles authentication, validation, business logic, and database operations using Prisma and Neon PostgreSQL.

The platform also includes protected administrative functionality for managing products and customer inquiries, supported by reliable data handling, concurrency protection, and server-authoritative pricing.

The project combines professional UI/UX design, responsive development, and full-stack architecture to support real retail operations.`,
    status: 'Completed',
    tools: [
      'Next.js',
      'React',
      'TypeScript',
      'Next.js Serverless Route Handlers',
      'REST-style APIs',
      'PostgreSQL (Neon)',
      'Prisma',
      'Better Auth',
      'Zod',
      'Cairo',
    ],
    tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Serverless APIs'],
    features: [
      'Bilingual Storefront — Arabic and English interfaces with RTL/LTR support.',
      'Product Catalog — Search, category and brand filters, sorting, and pagination.',
      'Product Details — Product specifications, availability, pricing, and image galleries.',
      'Custom Serverless Backend — REST-style APIs with validation and business logic.',
      'Customer Inquiry System — Persistent product requests with historical pricing snapshots.',
      'Secure Administration — Protected administrative access with Better Auth.',
      'Product Management — Product creation, editing, visibility, and category/brand assignment.',
      'Inquiry Management — Customer request tracking, status updates, and internal notes.',
      'Data Integrity — Prisma transactions, concurrency protection, and validated operations.',
      'Responsive Design — Mobile-friendly layouts, accessible controls, and loading/error states.',
    ],
    images: [
        {
        src: '/images/projects/pixel-store/pixel-store-services.png',
        alt: 'Pixel Store services and support interface',
      },
      {
        src: '/images/projects/pixel-store/pixel-store-homepage.png',
        alt: 'Pixel Store bilingual electronics storefront homepage',
      },
      {
        src: '/images/projects/pixel-store/pixel-store-product-catalog.png',
        alt: 'Pixel Store product catalog and category browsing interface',
      },
      {
        src: '/images/projects/pixel-store/pixel-store-product-details.png',
        alt: 'Pixel Store Arabic product details page with pricing and specifications',
      },
    
      {
        src: '/images/projects/pixel-store/pixel-store-category.png',
        alt: 'Pixel Store electronics category interface',
      },
    ],
    liveUrl: "https://pixelstoreonline.com",
    order: 2,
  },
  {
    slug: 'dashstack',
    visible: true,
    legacyId: '2',
    title: 'Dashstack',
    summary: 'React + Tailwind CSS',
    description: `A responsive React + Tailwind CSS dashboard for stock management, built with Vite. Users can sign up/log in, add, edit, and track products with an intuitive UI. Pure vanilla JavaScript.
Clean, fast, and easy to navigate.`,
    date: '10-8-2024',
    tools: ['React.js', 'Tailwind.CSS'],
    images: [
      {
        src: '/images/projects/dashstack/cover.jpg',
        alt: 'Dashstack stock management dashboard interface',
      },
    ],
    liveUrl: 'https://dash-stack-delta.vercel.app/',
    githubUrl: 'https://github.com/MernaHallak',
    archived: true,
  },
  {
    slug: 'edujar',
    visible: true,
    legacyId: '2',
    title: 'Edujar',
    summary: 'React + Tailwind CSS',
    description: `A comprehensive e-learning website offering courses across various fields, featuring virtual classrooms, assessment tests, and progress tracking. Built with React.js and Tailwind CSS for a responsive, user-friendly design.
Key Features:
✅ Level-categorized courses ✅ Live lesson streaming ✅ Integrated student/teacher management system`,
    date: '10-9-2024',
    tools: ['React.js'],
    images: [
      {
        src: '/images/projects/edujar/cover.jpg',
        alt: 'Edujar e-learning website interface',
      },
    ],
    liveUrl: 'https://edujar-merna.vercel.app',
    githubUrl: 'https://github.com/MernaHallak',
    archived: true,
  },
  {
    slug: 'codeflex',
    visible: true,
    title: 'CodeFlex',
    category: 'Full-Stack Computer Retail Platform',
    platform: 'Responsive Web Application',
    language: 'Arabic (RTL) / English (LTR)',
    summary:
      'CodeFlex is a bilingual, full-stack computer retail platform built with Next.js, featuring advanced hardware filtering, dual-currency pricing, customer purchase requests, and a secure dashboard for product, order, media, and analytics management.',
    overview: `CodeFlex is a full-stack, bilingual computer retail platform designed to simplify product discovery and sales inquiries.

Built with Next.js, TypeScript, Prisma, and PostgreSQL, the platform provides Arabic and English storefronts where customers can explore laptops and accessories, compare detailed hardware specifications, and filter products by CPU, RAM, storage, GPU, brand, condition, and price.

Customers can view USD and estimated Syrian pound pricing, communicate through WhatsApp, or submit purchase requests without creating an account.

The platform includes a secure administrative dashboard for managing products, brands, categories, images, orders, and storefront settings.

It also features first-party analytics, Cloudinary media management, localized routing, responsive interfaces, and data-preserving order workflows.`,
    status: 'Active',
    tools: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'PostgreSQL',
      'Prisma',
      'Better Auth',
      'Cloudinary',
      'Recharts',
      'next-intl',
      'Server Components',
      'Server Actions',
      'Route Handlers',
      'Zod',
      'Base UI',
      'Lucide React',
      'Class Variance Authority',
      'Next.js Image',
      'Geist',
      'Noto Sans Arabic',
    ],
    tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Tailwind CSS'],
    features: [
      'Bilingual Storefront — Arabic RTL and English LTR experiences with localized navigation, product content, routing, and metadata.',
      'Advanced Hardware Filtering — Filter by CPU, generation, RAM, storage, GPU, screen size, brand, condition, availability, and price, with search and pagination reflected in URL parameters.',
      'Product Details and Pricing — Detailed specifications, responsive image galleries, related products, stock information, and dual USD/SYP pricing.',
      'Customer Purchase Requests — Validated requests with duplicate prevention and historical product and price snapshots; this is a sales-lead workflow, not online payment.',
      'Secure Admin Dashboard — Better Auth, database-backed sessions, and server-side authorization protect administration.',
      'Product and Catalog Management — Manage products, brands, hierarchical categories, specifications, prices, stock, and images.',
      'Cloudinary Media Management — Managed uploads, optimized delivery, gallery ordering, ownership validation, and safe asset cleanup.',
      'First-Party Analytics — Reporting for page and product views, contact actions, order requests, conversion funnels, popular products, and completed revenue.',
      'Storefront Content Management — Manage hero content, featured products, exchange rates, business contact details, and storefront settings.',
      'Data Integrity and Performance — Historical order snapshots, safe deletion behavior, targeted caching, Server Components, and optimized images.',
    ],
    images: [
      {
        src: '/images/projects/codeflex/codeflex-arabic-homepage.png',
        alt: 'CodeFlex Arabic RTL storefront homepage',
      },
      {
        src: '/images/projects/codeflex/codeflex-product-catalog-filters.png',
        alt: 'CodeFlex product catalog with advanced hardware filters',
      },
      {
        src: '/images/projects/codeflex/codeflex-product-details.png',
        alt: 'CodeFlex Arabic product details and pricing page',
      },
      {
        src: '/images/projects/codeflex/codeflex-storefront-products.png',
        alt: 'CodeFlex Arabic storefront product showcase',
      },
    ],
    // githubUrl: 'https://github.com/mohammad3310033-eng/code-flex',
    liveUrl: 'https://code-flex.com',
    order: 3,
  },
  {
    slug: 'dubai-group-store',
    visible: true,
    title: 'Dubai Group Store',
    category: 'Laptop Storefront',
    platform: 'Responsive Web Application',
    language: 'Arabic (RTL)',
    summary:
      'An Arabic-first laptop storefront built with React, TypeScript, and Vite, featuring searchable product listings, category filters, detailed specifications, interactive image galleries, price conversion, and direct WhatsApp inquiries.',
    overview: `Dubai Group Store is a responsive Arabic laptop storefront developed to simplify product discovery and customer inquiries.

Built with React, TypeScript, Vite, and Tailwind CSS, the application connects to an external REST API to display products, categories, subcategories, pricing, and store information.

Customers can search and sort available laptops, explore category-specific listings, view detailed specifications, browse product images through an interactive gallery, and compare prices displayed in US dollars and Syrian pounds.

The platform also integrates WhatsApp and telephone contact flows, allowing customers to inquire directly about specific products.

Its interface emphasizes RTL accessibility, responsive product grids, reusable components, lightweight animations, and a clean shopping experience across desktop and mobile devices.`,
    status: 'Live',
    tools: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'React Router', 'REST API'],
    tags: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'REST API'],
    features: [
      'Arabic RTL Storefront — A responsive right-to-left shopping interface designed for Arabic-speaking customers.',
      'Product Search and Sorting — Search products by name and sort results by ascending or descending price.',
      'Category and Subcategory Browsing — Navigate organized laptop categories and narrow product listings using subcategory filters.',
      'Detailed Product Pages — Explore laptop descriptions, specifications, prices, discounts, and category information.',
      'Interactive Image Gallery — Browse product images through thumbnails, previous/next navigation, and image zoom.',
      'Currency Conversion — Display USD prices alongside Syrian pound conversions based on store settings.',
      'WhatsApp Product Inquiries — Generate product-specific WhatsApp messages to contact sellers directly.',
      'Responsive Product Experience — Responsive grids, lazy-loaded images, reusable product cards, hover effects, and mobile-friendly layouts.',
      'REST API Integration — Load product listings, category data, product details, and store settings through an external API.',
    ],
    images: [
      {
        src: '/images/projects/dubai-group-store/dubai-homepage.png',
        alt: 'Dubai Group Store Arabic laptop storefront homepage',
      },
      {
        src: '/images/projects/dubai-group-store/dubai-product-details.png',
        alt: 'Dubai Group Store Arabic laptop product details page',
      },
      {
        src: '/images/projects/dubai-group-store/dubai-admin-product-editor.png',
        alt: 'Dubai Group Store administrative product editor',
      },
      {
        src: '/images/projects/dubai-group-store/dubai-admin-settings.png',
        alt: 'Dubai Group Store administrative settings screen',
      },
    ],
    liveUrl: 'https://www.dubai-group.net/',
    order: 4,
  },
  {
    slug: 'schs',
    visible: true,
    title: 'SCHS',
    category: 'Healthcare / Full-Stack Web Application',
    location: 'Damascus, Syria',
    summary: 'Specialized Clinic for Hearing and Speech',
    description:
      'An Arabic-first healthcare platform built with Next.js, featuring hearing and speech services, educational articles, a secure PostgreSQL-powered CMS, and SEO-friendly localized routing.',
    overview: `SCHS is a full-stack healthcare website developed for the Specialized Clinic for Hearing and Speech in Damascus, Syria.

The platform provides an Arabic-first, fully responsive experience where visitors can explore hearing and speech services, discover diagnostic tests, read educational articles, and contact the clinic.

Behind the public website is a custom administrative content management system built with Next.js, Prisma, and PostgreSQL. It enables secure article management, publishing workflows, image optimization, and content updates.

The project also implements RTL support, localized Arabic routes, SEO metadata, server-side rendering, ISR, and responsive design.`,
    role: 'Full-Stack Developer & UI/UX Designer',
    status: 'Live',
    tools: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'PostgreSQL',
      'Prisma',
      'Framer Motion',
      'Sharp',
    ],
    features: [
      'Arabic-first RTL experience — Localized routes and responsive RTL layouts.',
      'Custom content management system — Secure article creation, editing, publishing, and organization.',
      'PostgreSQL and Prisma integration — Structured, database-backed article management.',
      'Secure admin authentication — Password verification, signed cookies, and protected admin routes.',
      'SEO and localized routing — Canonical Arabic URLs, metadata, sitemap, redirects, and article data.',
      'Optimized media management — Sharp processing, WebP optimization, cover images, and galleries.',
      'Performance and rendering — Server Components, ISR-backed article pages, and cache revalidation.',
      'Responsive user experience — Mobile navigation, galleries, and subtle interface animations.',
      'Patient communication — WhatsApp, telephone, embedded maps, and social channels.',
    ],
    images: [
      {
        src: '/images/projects/schs/schs-homepage.jpg',
        alt: 'SCHS Arabic homepage for the Specialized Clinic for Hearing and Speech',
      },
      {
        src: '/images/projects/schs/schs-articles.png',
        alt: 'SCHS Arabic articles listing',
      },
      {
        src: '/images/projects/schs/schs-article-detail.png',
        alt: 'SCHS Arabic article detail page',
      },
      {
        src: '/images/projects/schs/schs-hearing-test.png',
        alt: 'SCHS hearing tests page',
      },
      {
        src: '/images/projects/schs/schs-contact.png',
        alt: 'SCHS contact page with an embedded Damascus map',
      },
      {
        src: '/images/projects/schs/schs-admin-articles.png',
        alt: 'SCHS administrative article management screen',
      },
      {
        src: '/images/projects/schs/schs-admin-editor.png',
        alt: 'SCHS administrative article editor',
      },
    ],
    liveUrl: 'https://schs-sy.com/',
    order: 1,
  },
  {
    slug: 'portfolio',
    visible: false,
    legacyId: '3',
    title: 'Portfolio',
    summary: 'React + Tailwind CSS',
    description:
      'A personal portfolio website to showcase projects and skills, built with modern tech like React.js and Tailwind CSS for full responsiveness. Features a sleek interface with project filtering by category.',
    date: '2-11-2024',
    tools: ['React.js', 'Tailwind.CSS'],
    features: [
      'Interactive project gallery',
      'Flawless cross-device browsing',
      'Easy content updates',
    ],
    images: [
      {
        src: '/images/projects/portfolio/cover.png',
        alt: 'Portfolio website interface preview',
      },
    ],
    liveUrl: 'merna-hallak-portfollio.vercel.app',
    githubUrl: 'https://github.com/MernaHallak',
    order: 5,
  },
  {
    slug: 'products',
    visible: true,
    legacyId: '4',
    title: 'Products',
    summary: 'React + Tailwind CSS',
    description: `A lightweight product management system built with core web technologies (HTML, CSS, JavaScript) without external libraries. Enables users to add new products, delete existing ones, and instantly search through items. Features a clean interface with local data storage for fast performance.`,
    date: '13-9-2024',
    images: [
      {
        src: '/images/projects/products/cover.jpg',
        alt: 'Products web application interface',
      },
    ],
    liveUrl: 'https://products-inky-pi.vercel.app/',
    githubUrl: 'https://github.com/MernaHallak',
    archived: true,
  },
];
