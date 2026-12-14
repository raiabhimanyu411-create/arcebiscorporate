// All homepage copy lives here so the content team can edit it without touching layout code.

export const NAV = [
  { label: 'Solutions', to: '/solutions', hasMenu: true },
  { label: 'Industries', to: '/', section: 'industries' },
  { label: 'Technology', to: '/', section: 'technology' },
  { label: 'Our Approach', to: '/', section: 'approach' },
  { label: 'Company', to: '/', section: 'why-acrebis' },
];

export const VERTICALS = [
  {
    id: 'inventory',
    icon: 'box',
    title: 'Inventory Verification',
    tagline: 'Know what you have.',
    description:
      'Verify physical inventory through professional teams or smartphone-powered software.',
    products: ['ACCUKOUNT360', 'ACCUKOUNT', 'ACCUKOUNT Pharma'],
    cta: 'Explore Inventory Solutions',
    to: '/solutions',
    section: 'inventory',
  },
  {
    id: 'asset',
    icon: 'tag',
    title: 'Asset Verification',
    tagline: 'Know what you own.',
    description:
      'Establish the existence, location, condition and accountability of enterprise assets.',
    products: ['ASSETKOUNT'],
    cta: 'Explore Asset Solutions',
    to: '/solutions',
    section: 'asset',
  },
  {
    id: 'retail',
    icon: 'store',
    title: 'Retail Business Execution',
    tagline: 'Know what gets done.',
    description:
      'Connect head office with frontline teams and monitor operational execution.',
    products: ['acrebis.ai'],
    cta: 'Explore Retail Solutions',
    to: '/solutions',
    section: 'retail',
  },
];

export const PRODUCTS = [
  {
    id: 'accukount360',
    vertical: 'inventory',
    name: 'ACCUKOUNT360',
    category: 'Full-Service Inventory Solutions',
    description:
      'Leave your stocktakes to experienced professionals. Our teams combine proven counting methodologies, scanning technology and structured reporting to deliver accurate, traceable inventory results.',
    image: '/images/accukount360.jpg',
    imageAlt: 'Inventory professional scanning cartons in a warehouse',
    primary: 'Explore Services',
    secondary: 'Request a Quote',
  },
  {
    id: 'accukount',
    vertical: 'inventory',
    name: 'ACCUKOUNT',
    category: 'Smartphone-Powered Inventory Solutions',
    description:
      'Empower your own teams to conduct stocktakes using smartphones and existing devices, with real-time visibility, controlled verification and audit-ready reporting.',
    image: '/images/accukount.jpg',
    imageAlt: 'Store employee counting stock with a smartphone',
    primary: 'Explore ACCUKOUNT',
    secondary: 'Request a Demo',
  },
  {
    id: 'accukount-pharma',
    vertical: 'inventory',
    name: 'ACCUKOUNT Pharma',
    category: 'Pharmacy Inventory Solutions',
    description:
      'Verify incoming supplies, manage physical inventory, monitor product expiry and strengthen batch-level visibility through purpose-built pharmacy workflows.',
    image: '/images/pharma.jpg',
    imageAlt: 'Pharmacist verifying medicine packaging',
    primary: 'Explore Pharma',
    secondary: 'Discuss a Pilot',
  },
  {
    id: 'assetkount',
    vertical: 'asset',
    name: 'ASSETKOUNT',
    category: 'Enterprise Asset Verification',
    description:
      'Connect fixed asset records with physical evidence, manage discrepancies and establish accountability across locations, departments and custodians.',
    image: '/images/assetkount.jpg',
    imageAlt: 'Employee scanning an asset tag on a laptop',
    primary: 'Explore ASSETKOUNT',
    secondary: 'Plan a Pilot',
    wide: true,
  },
  {
    id: 'acrebis-ai',
    vertical: 'retail',
    name: 'acrebis.ai',
    category: 'Retail Business Execution Platform',
    description:
      'Bring tasks, audits, communication, knowledge and operational performance together to drive consistent execution across your retail network.',
    image: '/images/acrebis-ai.jpg',
    imageAlt: 'Retail managers reviewing store execution on a tablet',
    primary: 'Explore acrebis.ai',
    secondary: 'Request a Demo',
    wide: true,
  },
];

export const FINDER = [
  {
    need: 'I want professionals to conduct our stocktake.',
    short: 'Outsource our stocktake',
    product: 'accukount360',
    summary:
      'Experienced counting teams, scanning technology and structured reporting for accurate, traceable results.',
  },
  {
    need: 'I want our own employees to conduct stocktakes.',
    short: 'Run stocktakes with our own team',
    product: 'accukount',
    summary:
      'Smartphone-powered stocktakes with real-time visibility, controlled verification and audit-ready reports.',
  },
  {
    need: 'I want to control pharmacy inventory, receipts and expiry.',
    short: 'Manage pharmacy inventory and expiry',
    product: 'accukount-pharma',
    summary:
      'Purpose-built pharmacy workflows for receipts, physical inventory, expiry and batch-level visibility.',
  },
  {
    need: 'I want to verify our fixed asset register.',
    short: 'Verify our fixed asset register',
    product: 'assetkount',
    summary:
      'Match physical assets to your register with evidence of location, condition and custody.',
  },
  {
    need: 'I want to improve execution across our retail stores.',
    short: 'Improve execution across stores',
    product: 'acrebis-ai',
    summary:
      'Tasks, audits, communication and performance in one platform for consistent store execution.',
  },
];

export const APPROACH = [
  { step: 'Capture', detail: 'Physical evidence', icon: 'camera' },
  { step: 'Verify', detail: 'Establish accuracy', icon: 'shield' },
  { step: 'Reconcile', detail: 'Identify differences', icon: 'layers' },
  { step: 'Act', detail: 'Resolve exceptions', icon: 'gear' },
  { step: 'Monitor', detail: 'Track outcomes', icon: 'bars' },
];

// status: 'available' = in production today, 'planned' = on the roadmap.
// Confirm each status with the product team before launch.
export const TECHNOLOGY = [
  {
    title: 'Mobile-First Technology',
    detail: 'Smartphones, tablets and industrial handheld devices.',
    icon: 'devices',
    status: 'available',
  },
  {
    title: 'Barcode & RFID',
    detail: 'Physical identification and verification of stock and assets.',
    icon: 'barcode',
    status: 'available',
  },
  {
    title: 'AI & Intelligent Automation',
    detail: 'Data extraction, exception identification and workflow assistance.',
    icon: 'chip',
    status: 'available',
  },
  {
    title: 'Enterprise Integration',
    detail: 'ERP, POS and business system connectivity.',
    icon: 'database',
    status: 'available',
  },
  {
    title: 'Real-Time Analytics',
    detail: 'Dashboards, operational visibility and reporting.',
    icon: 'trend',
    status: 'available',
  },
  {
    title: 'Security & Governance',
    detail: 'Role-based access, approval workflows and audit trails.',
    icon: 'lock',
    status: 'available',
  },
];

export const INDUSTRIES = [
  {
    name: 'Fashion & Lifestyle Retail',
    short: 'Fashion & Lifestyle',
    icon: 'bag',
    products: ['ACCUKOUNT360', 'ACCUKOUNT', 'ASSETKOUNT', 'acrebis.ai'],
    challenge: 'High SKU counts, seasonal ranges and many stores to keep in step.',
    image: '/images/hero.jpg',
  },
  {
    name: 'Grocery & Supermarkets',
    short: 'Grocery',
    icon: 'cart',
    products: ['ACCUKOUNT360', 'ACCUKOUNT', 'acrebis.ai'],
    challenge: 'Fast-moving stock, shrinkage and consistent standards across every aisle.',
    image: '/images/accukount.jpg',
  },
  {
    name: 'Pharmacy',
    short: 'Pharmacy',
    icon: 'pill',
    products: ['ACCUKOUNT Pharma', 'ACCUKOUNT360', 'ASSETKOUNT'],
    challenge: 'Receipts, expiry dates and batch-level control for regulated stock.',
    image: '/images/pharmacist.jpg',
  },
  {
    name: 'Hospitals & Healthcare',
    short: 'Healthcare',
    icon: 'heart',
    products: ['ACCUKOUNT360', 'ACCUKOUNT', 'ASSETKOUNT'],
    challenge: 'Clinical supplies and high-value equipment spread across departments.',
    image: '/images/pharma.jpg',
  },
  {
    name: 'Warehousing & Logistics',
    short: 'Warehousing',
    icon: 'warehouse',
    products: ['ACCUKOUNT360', 'ACCUKOUNT', 'ASSETKOUNT'],
    challenge: 'Large volumes, tight cut-offs and accurate stock positions for every client.',
    image: '/images/accukount360.jpg',
  },
  {
    name: 'Manufacturing',
    short: 'Manufacturing',
    icon: 'factory',
    products: ['ACCUKOUNT360', 'ACCUKOUNT', 'ASSETKOUNT'],
    challenge: 'Raw materials, work in progress and plant assets that must reconcile.',
    image: '/images/accukount360.jpg',
  },
  {
    name: 'Hospitality',
    short: 'Hospitality',
    icon: 'bell',
    products: ['ACCUKOUNT', 'ASSETKOUNT'],
    challenge: 'Outlet stock and property assets across hotels, kitchens and venues.',
    image: '/images/acrebis-ai.jpg',
  },
  {
    name: 'Education',
    short: 'Education',
    icon: 'cap',
    products: ['ASSETKOUNT'],
    challenge: 'Campus equipment and IT assets held by many departments and custodians.',
    image: '/images/finder.jpg',
  },
  {
    name: 'Corporate & Financial Services',
    short: 'Corporate & Finance',
    icon: 'building',
    products: ['ASSETKOUNT'],
    challenge: 'Fixed asset registers that must stand up to audit across every office.',
    image: '/images/assetkount.jpg',
  },
];

export const WHY = [
  { title: 'Founded in Singapore', detail: 'A Singapore-based business with a global outlook.' },
  {
    title: 'Operational experience',
    detail: 'Practical understanding of physical verification and frontline operations.',
  },
  {
    title: 'Enterprise technology',
    detail: 'Software designed around controlled business processes.',
  },
  {
    title: 'Flexible delivery',
    detail: 'Professional services, self-service software and supported implementation.',
  },
  {
    title: 'Customer-led innovation',
    detail: 'Solutions developed around real operational requirements.',
  },
];

export const ALLIANCES = ['WIS International', 'FAIRSON'];

export const CONTACT_EMAIL = 'contact@acrebis.com';
