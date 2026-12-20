export interface RevenueStream {
  id: string;
  name: string;
  sharePct: number;
  type: string;
  indiaPricing: string;
  globalPricing: string;
  scalingNote: string;
  color: string;
}

export interface FeatureSpec {
  number: string;
  title: string;
  goal: string;
  mechanism: string;
  benefit: string;
  phase: 'MVP' | 'V2';
}

export interface JourneyStage {
  stage: string;
  channel: string;
  action: string;
  conversionTrigger: string;
  metric: string;
}

export interface TechStackRow {
  layer: string;
  choice: string;
  why: string;
  monthlyCostStart: string;
  scaleUpgrade: string;
}

export interface GrowthChannel {
  channel: string;
  strategy: string;
  cacEstimate: string;
  effort: 'Low' | 'Medium' | 'High';
  indiaTactic: string;
}

export interface RiskItem {
  category: string;
  risk: string;
  severity: 'High' | 'Medium';
  solution: string;
}

export interface RoadmapMilestone {
  id: string;
  window: string;
  phase: string;
  title: string;
  deliverable: string;
  kpi: string;
}

export interface CompetitorRow {
  platform: string;
  storefront: string;
  autoAffiliate: string;
  digitalProducts: string;
  aiBroadcast: string;
  indiaPayout: string;
}

export const BRAND_INFO = {
  name: 'LinkMint',
  tagline: 'Ek baar setup karo. Har share pe kamaao.',
  taglineEn: 'Set up once. Earn from every share.',
  oneLinePitch:
    'LinkMint ek AI-powered micro-storefront aur smart affiliate automation app hai jo students, homemakers, creators aur WhatsApp/Telegram admins ko sirf 10 minute/day mein automated passive income storefront chalane deta hai — India aur Global dono markets ke liye.',
  heroImage: '/src/assets/images/linkmint_workspace_hero_1797801017665.jpg',
  founderAvatar: '/src/assets/images/linkmint_founder_avatar_1797801019727.jpg',
};

export const COMPETITORS: CompetitorRow[] = [
  {
    platform: 'Linktree / Beacons',
    storefront: 'Haan',
    autoAffiliate: 'Nahi',
    digitalProducts: 'Basic',
    aiBroadcast: 'Nahi',
    indiaPayout: 'USD / High fee',
  },
  {
    platform: 'EarnKaro / CueLinks',
    storefront: 'Nahi',
    autoAffiliate: 'Manual paste',
    digitalProducts: 'Nahi',
    aiBroadcast: 'Nahi',
    indiaPayout: 'UPI / Bank',
  },
  {
    platform: 'Gumroad / Topmate',
    storefront: 'Haan',
    autoAffiliate: 'Nahi',
    digitalProducts: 'Haan',
    aiBroadcast: 'Nahi',
    indiaPayout: 'Limited UPI',
  },
  {
    platform: 'LinkMint',
    storefront: 'SEO Micro-Store',
    autoAffiliate: 'Auto Geo-Router',
    digitalProducts: 'Built-in 12% fee',
    aiBroadcast: 'WhatsApp + TG AI',
    indiaPayout: 'Instant UPI + Stripe',
  },
];

export const REVENUE_STREAMS: RevenueStream[] = [
  {
    id: 'subscription',
    name: 'Freemium + Pro Subscription',
    sharePct: 32,
    type: 'Recurring SaaS',
    indiaPricing: '₹199/mo ya ₹1,499/yr (Pro)',
    globalPricing: '$9/mo ya $79/yr',
    scalingNote: 'Custom domain, zero platform fee on digital sales, unlimited AI auto-posts, priority affiliate boosts.',
    color: '#065F46',
  },
  {
    id: 'affiliate',
    name: 'Affiliate Commission Rev-Share',
    sharePct: 28,
    type: 'Passive Share',
    indiaPricing: 'Free users: 80/20 split (platform 20%)',
    globalPricing: 'Amazon, Flipkart, Impact, ClickBank',
    scalingNote: 'Jaise hi storefront traffic compound hota hai (SEO + WhatsApp shares), LinkMint ko bina ads chalaye 20% recurring cut milta hai.',
    color: '#047857',
  },
  {
    id: 'marketplace',
    name: 'Digital Marketplace Fee',
    sharePct: 16,
    type: 'Transaction Fee',
    indiaPricing: '12% fee (Free) · 3% fee (Pro)',
    globalPricing: 'Templates, PDF guides, study notes',
    scalingNote: 'Creator ₹199 ki PDF beche to ₹24 LinkMint ka; GMV badhne pe zero extra server cost ke saath profit margin 90%+.',
    color: '#0F766E',
  },
  {
    id: 'whitelabel',
    name: 'White-Label / Agency Reselling',
    sharePct: 12,
    type: 'B2B High-Ticket',
    indiaPricing: '₹2,999–₹9,999/mo per agency',
    globalPricing: '$49–$149/mo (custom brand)',
    scalingNote: 'Coaching institutes, deal networks aur creators apna branded app chalate hain; ek agency = 100+ active sub-users.',
    color: '#334155',
  },
  {
    id: 'ads',
    name: 'Smart Native & Rewarded Ads',
    sharePct: 7,
    type: 'Non-Intrusive Ads',
    indiaPricing: 'Free tier footer sponsor + unlock ad',
    globalPricing: 'AdMob rewarded credits + D2C slots',
    scalingNote: 'Zero pop-ups on storefronts; users optional rewarded video dekhkar extra AI deal credits unlock karte hain.',
    color: '#64748B',
  },
  {
    id: 'iap',
    name: 'In-App Purchases (Add-on Packs)',
    sharePct: 5,
    type: 'One-Time IAP',
    indiaPricing: '₹49–₹299 credit packs / themes',
    globalPricing: '$1.99–$9.99 festival packs',
    scalingNote: 'Diwali, Big Billion Days aur Black Friday ready-made festival storefronts + extra AI broadcast credits.',
    color: '#94A3B8',
  },
];

export const CORE_FEATURES: FeatureSpec[] = [
  {
    number: '01',
    title: '60-Second Onboarding Flow',
    goal: 'Naye user ko pehle 2 minute mein live earning storefront dena.',
    mechanism: 'Phone OTP / Google login → 2 niches select (Tech, Fashion, Study, Home) → instant live URL (linkmint.in/naam) auto-populated with 10 live deals.',
    benefit: 'First-session activation rate 65%+ aur zero blank-screen drop-off.',
    phase: 'MVP',
  },
  {
    number: '02',
    title: 'Main Earnings & Action Dashboard',
    goal: 'Har roz sirf 10 minute ka clear checklist dena.',
    mechanism: 'Top bar mein Aaj ke 3 approved AI deals, 1-tap WhatsApp/Telegram share, live click count, aur estimated pending vs confirmed commission ledger.',
    benefit: 'Clutter-free UX: user confuse nahi hota, roz wapas aakar sirf 1-tap approve karta hai.',
    phase: 'MVP',
  },
  {
    number: '03',
    title: 'Smart Geo-Link Automation Engine',
    goal: 'Ek hi link se India aur Global dono visitors se kamaai.',
    mechanism: 'Cron worker + URL parser: Indian visitor ko Flipkart/Amazon.in pe redirect, US/UK visitor ko Amazon.com/ClickBank pe. Out-of-stock links auto-swap hote hain.',
    benefit: '30–40% wasted clicks bachte hain aur expired deals se trust kharab nahi hota.',
    phase: 'MVP',
  },
  {
    number: '04',
    title: 'Gemini AI Deal Curator & Kit Writer',
    goal: 'Bina copywriting ya research ke daily high-converting posts.',
    mechanism: 'Server-side Gemini API price drops analyze karke Hinglish/English WhatsApp captions, Telegram polls, Reel hooks, aur ₹199 PDF outlines auto-generate karti hai.',
    benefit: 'User ka rozana 2 ghante ka content kaam 3 minute mein finish hota hai.',
    phase: 'MVP',
  },
  {
    number: '05',
    title: 'Digital Mini-Product Vault',
    goal: 'Sirf affiliate pe depend kiye bina high-margin income.',
    mechanism: 'User ready-made niche PLR/original templates (resume kit, exam planner, meal chart, Notion budget) upload ya customize karke UPI/Stripe se instant bech sakta hai.',
    benefit: '88–97% margin per sale vs 3–9% affiliate commission.',
    phase: 'V2',
  },
  {
    number: '06',
    title: 'Retention Streaks & Price-Drop Pings',
    goal: 'User ko daily 10-minute habit loop mein rakhna.',
    mechanism: '7-day share streak = free Pro AI credit pack. Festival reminders (Big Billion Days, Prime Day, Black Friday) + "Aaj aapke link pe ₹140 commission pending hai" push alert.',
    benefit: 'D30 retention 2.2x better than plain affiliate apps.',
    phase: 'V2',
  },
  {
    number: '07',
    title: 'Dual-Sided Viral Referral Loop',
    goal: 'Paid ads ke bina organic user growth.',
    mechanism: 'Har free storefront ke footer pe quiet "Built on LinkMint — Start earning free" link + referral code jisse referrer ko life-time 5% bonus platform share milta hai.',
    benefit: 'K-factor 0.35–0.55 target; CAC ko ₹18–₹35 ke neeche rakhta hai.',
    phase: 'MVP',
  },
  {
    number: '08',
    title: 'User Analytics & Payout Ledger',
    goal: 'Transparent earning tracking for maximum trust.',
    mechanism: 'Category-wise EPC (earnings per click), peak click hour, WhatsApp vs Instagram conversion split, aur TDS/GST-ready downloadable monthly statement.',
    benefit: 'Users data dekh kar sirf top-converting niches scale karte hain.',
    phase: 'V2',
  },
];

export const USER_JOURNEY: JourneyStage[] = [
  {
    stage: '01. Acquisition',
    channel: 'WhatsApp forwards · Reels · YouTube Shorts',
    action: 'Kisi dost ke storefront footer ya "₹3,000/mo student setup" Reel se landing page pe aata hai.',
    conversionTrigger: 'Zero-risk promise: no investment, no coding, 60-sec setup.',
    metric: 'Target CTR: 4–7% · Install CVR: 28%',
  },
  {
    stage: '02. First Value (Aha!)',
    channel: 'In-app Onboarding',
    action: '2 niche select karta hai; AI turant ready storefront + pehla shareable WhatsApp deal bana deta hai.',
    conversionTrigger: 'Pehle hi din dost/group se real clicks aur ₹10 signup bonus ledger mein dikhta hai.',
    metric: 'D1 Activation: 65%+',
  },
  {
    stage: '03. Conversion (Free → Pro)',
    channel: 'In-app upgrade prompt',
    action: 'Jab user ki monthly earning ₹500–₹1,000 cross karti hai ya 3+ digital items list karta hai.',
    conversionTrigger: 'Math clear hai: ₹199 Pro lene pe 20% affiliate cut + 9% marketplace fee bach jaati hai.',
    metric: 'Target Free→Pro: 4–8%',
  },
  {
    stage: '04. Long-Term Retention',
    channel: 'Automated Queue + SEO + Payouts',
    action: 'User ka storefront Google pe index ho chuka hota hai aur har mahine UPI auto-payout milta hai.',
    conversionTrigger: 'High switching cost (brand URL, WhatsApp audience, SEO traffic, recurring payouts).',
    metric: 'Monthly Churn: < 5%',
  },
];

export const TECH_STACK: TechStackRow[] = [
  {
    layer: 'Frontend (Mobile + Web)',
    choice: 'Flutter (Mobile) + Next.js / React (Web Storefronts)',
    why: 'Single Dart codebase se Android/iOS (India low-end phones smooth), Next.js SSR se Google SEO lightning fast.',
    monthlyCostStart: '₹0 (Vercel Hobby)',
    scaleUpgrade: 'Vercel Pro ($20/mo)',
  },
  {
    layer: 'Backend & Automation',
    choice: 'Node.js (Express / Fastify) + BullMQ Workers',
    why: 'Link redirector <40ms latency, scheduled price-drop crons, WhatsApp/Telegram queue workers.',
    monthlyCostStart: '₹500–₹1,200 (Railway / Render)',
    scaleUpgrade: 'Cloud Run / AWS ECS',
  },
  {
    layer: 'Database & Cache',
    choice: 'PostgreSQL (Supabase) + Redis (Upstash)',
    why: 'Financial ledgers aur affiliate payouts ke liye strict ACID SQL; geo-redirect caching ke liye Redis.',
    monthlyCostStart: '₹0 (Free Tiers)',
    scaleUpgrade: 'Supabase Pro ($25/mo) + Redis',
  },
  {
    layer: 'AI Engine',
    choice: 'Gemini API (server-side proxy) + Structured JSON',
    why: 'Fast, low-cost Hinglish/English copy, price-drop scoring, auto digital-product outlines.',
    monthlyCostStart: '₹300–₹1,500',
    scaleUpgrade: 'Prompt caching + batch jobs',
  },
  {
    layer: 'Payments & Payouts',
    choice: 'Razorpay / Cashfree (India) + Stripe Connect (Global)',
    why: 'UPI Autopay for ₹199 subscriptions, RazorpayX for instant user payouts, Stripe for USD/EUR.',
    monthlyCostStart: '2% txn fee only',
    scaleUpgrade: 'Negotiated 1.5% + split payouts',
  },
  {
    layer: 'Analytics & Attribution',
    choice: 'PostHog + Firebase Analytics + ClickHouse (later)',
    why: 'Funnels, retention cohorts, storefront click tracking aur K-factor referral reporting.',
    monthlyCostStart: '₹0 (1M events free)',
    scaleUpgrade: 'Self-hosted PostHog / Cloud',
  },
  {
    layer: 'Hosting & CDN',
    choice: 'Cloudflare (DNS/CDN/WAF) + Google Cloud Run',
    why: 'Edge redirect speed worldwide, free SSL for white-label custom domains, DDoS safety.',
    monthlyCostStart: '₹0–₹1,000',
    scaleUpgrade: 'Cloudflare for SaaS ($2/mo + domains)',
  },
];

export const GROWTH_CHANNELS: GrowthChannel[] = [
  {
    channel: 'WhatsApp & Telegram Seeding',
    strategy: 'College deal admins, women reseller groups, aur exam-prep channels ko "Pro Free 60 Days" pilot do.',
    cacEstimate: '₹0–₹15',
    effort: 'High',
    indiaTactic: 'Ready-made Diwali / Amazon Sale broadcast packs jisme LinkMint link subtly embedded ho.',
  },
  {
    channel: 'Instagram Reels & YouTube Shorts',
    strategy: 'Screen-recorded "10 min/day real setup" series — zero Lamborghini/scam vibes, transparent real numbers.',
    cacEstimate: '₹12–₹35',
    effort: 'Medium',
    indiaTactic: 'Hinglish tutorials + comment automation ("MINT") jo DM mein free storefront link bheje.',
  },
  {
    channel: 'Programmatic SEO Storefronts',
    strategy: 'Har user ka curated collection page (e.g., "Best laptops under ₹45,000 in 2026") Google pe rank karwao.',
    cacEstimate: '₹5–₹12',
    effort: 'Medium',
    indiaTactic: 'Festival keyword pages ("Flipkart Big Billion Days tech deals") automatic generate karo.',
  },
  {
    channel: 'Micro-Influencer Affiliate Program',
    strategy: '5K–50K follower finance/tech/study creators ko flat fee ke bajay 25% recurring Pro commission do.',
    cacEstimate: 'Rev-share only',
    effort: 'Medium',
    indiaTactic: 'Unka apna branded LinkMint storefront launch karke real earnings case study banao.',
  },
  {
    channel: 'Paid Acquisition (Post-PMF)',
    strategy: 'Sirf un audiences pe retargeting jinhone waitlist ya organic reel dekhi; Meta Reels + Google App Campaigns.',
    cacEstimate: '₹40–₹90',
    effort: 'Low',
    indiaTactic: 'Day 60+ ke baad start karo jab Free→Pro LTV > 3× CAC prove ho chuke ho.',
  },
  {
    channel: 'Built-in Viral Footer Loop',
    strategy: 'Har Free user storefront footer & PDF last page pe clean "Powered by LinkMint" referral badge.',
    cacEstimate: '₹0',
    effort: 'Low',
    indiaTactic: 'Pro upgrade karne pe badge hat sakta hai — natural upgrade trigger bhi banta hai.',
  },
];

export const RISK_MATRIX: RiskItem[] = [
  {
    category: 'Competition',
    risk: 'EarnKaro, CueLinks ya Linktree same automation feature add kar sakte hain.',
    severity: 'Medium',
    solution: 'Dual wedge banao: AI Hinglish/regional automation + built-in digital product checkout + SEO storefronts. Regional Telegram/WhatsApp community lock-in copy karna mushkil hai.',
  },
  {
    category: 'User Acquisition Cost',
    risk: '"Earn money online" ads Meta/Google pe mehenge aur low-trust hote hain.',
    severity: 'High',
    solution: 'Cold paid ads avoid karo shuruat mein. Seed 500 micro-community admins, footer viral loop, aur transparent creator case studies se organic CAC < ₹30 rakho.',
  },
  {
    category: 'Platform Policy (Google/Apple)',
    risk: 'Play Store / App Store "Make money fast" claims ya spammy affiliate apps ko suspend kar dete hain.',
    severity: 'High',
    solution: 'App ko strictly "Creator Storefront & Link Management SaaS" ke roop mein position karo (not "money-making app"). Digital products ke liye web checkout / Razorpay web link use karo jahan Apple 30% fee apply na ho.',
  },
  {
    category: 'India Legal, Tax & ASCI Compliance',
    risk: 'TDS (Sec 194H/194O), GST thresholds, aur ASCI undisclosed affiliate link penalties.',
    severity: 'High',
    solution: 'Har auto-post mein mandatory "#ad / Affiliate link" toggle by default on. PAN/KYC verification payout se pehle (threshold ₹500). Chartered Accountant se marketplace vs reseller GST structure clear rakho.',
  },
];

export const MVP_VS_FULL = {
  mvp: [
    'Phone OTP / Google login + 60-second storefront builder',
    'Smart Geo-Link router (Amazon.in, Flipkart, EarnKaro, Amazon.com)',
    'Gemini AI Deal-Post Writer (WhatsApp/Telegram Hinglish + English)',
    'Manual link paste → auto-shorten + click counter',
    'Basic UPI payout request ledger (₹500 minimum)',
    'Built-in referral code + storefront footer viral link',
    'Razorpay ₹199/mo Pro subscription checkout',
  ],
  full: [
    'Automated Telegram Bot & WhatsApp Channel scheduling queue',
    'Digital Mini-Product Marketplace (PDFs, templates, Notion kits, 12% fee)',
    'Auto price-drop tracker & out-of-stock replacement engine',
    'Stripe Connect multi-currency payouts (USD/EUR/GBP)',
    'White-label SaaS mode with custom domains & agency sub-accounts',
    'Rewarded ad credit unlocks + seasonal festival storefront packs',
    'Full TDS/GST automated monthly invoices & EPC cohort analytics',
  ],
};

export const INITIAL_ROADMAP: RoadmapMilestone[] = [
  {
    id: 'r1',
    window: 'Day 1–10',
    phase: 'Foundation',
    title: 'Validate with 25 Telegram/WhatsApp Admins',
    deliverable: 'Interviews, landing page waitlist, niche deal template test via manual Google Sheet.',
    kpi: '25 confirmed beta admins',
  },
  {
    id: 'r2',
    window: 'Day 11–22',
    phase: 'MVP Build',
    title: 'Ship Core Web Storefront + AI Writer',
    deliverable: 'Auth, smart redirect router, Gemini deal-kit endpoint, storefront URL generator.',
    kpi: 'Link redirect < 50ms',
  },
  {
    id: 'r3',
    window: 'Day 23–30',
    phase: 'Closed Beta',
    title: 'Launch Payments & Referral Tracking',
    deliverable: 'Razorpay ₹199 Pro plan, UPI payout ledger, footer viral link, ASCI disclosure toggle.',
    kpi: '100 active storefronts',
  },
  {
    id: 'r4',
    window: 'Day 31–45',
    phase: 'Seeding',
    title: 'Creator & Community Distribution Push',
    deliverable: '30 Hinglish Reels/Shorts, 10 college deal-club partnerships, Amazon Sale campaign kit.',
    kpi: '1,000 registered users',
  },
  {
    id: 'r5',
    window: 'Day 46–60',
    phase: 'Monetization',
    title: 'Launch Digital Mini-Product Checkout',
    deliverable: 'Allow creators to sell ₹99–₹499 PDFs/templates (12% fee free, 3% Pro) + streak rewards.',
    kpi: '₹50K–₹1L monthly GMV',
  },
  {
    id: 'r6',
    window: 'Day 61–75',
    phase: 'Global + SEO',
    title: 'Enable Stripe + Programmatic SEO Pages',
    deliverable: 'US/UK affiliate routing (Amazon.com/ClickBank), auto-indexed comparison pages.',
    kpi: '20% non-India clicks',
  },
  {
    id: 'r7',
    window: 'Day 76–90',
    phase: 'Scale',
    title: 'Pilot White-Label Agency Tier & Paid Retargeting',
    deliverable: 'Onboard 5 coaching/deal agencies at ₹4,999/mo + reinvest profit into Meta retargeting.',
    kpi: '3,000–5,000 active users',
  },
];

export interface ProjectionScenario {
  tierLabel: string;
  users: number;
  proConvConservative: number;
  proConvOptimistic: number;
  proArpuInr: number;
  affiliatePerUserConservative: number;
  affiliatePerUserOptimistic: number;
  marketplaceFeeConservative: number;
  marketplaceFeeOptimistic: number;
  whitelabelClientsConservative: number;
  whitelabelClientsOptimistic: number;
  whitelabelArpuInr: number;
  adsIapConservative: number;
  adsIapOptimistic: number;
}

export const PROJECTION_PRESETS: ProjectionScenario[] = [
  {
    tierLabel: '1,000 Users',
    users: 1000,
    proConvConservative: 0.035,
    proConvOptimistic: 0.07,
    proArpuInr: 199,
    affiliatePerUserConservative: 18,
    affiliatePerUserOptimistic: 42,
    marketplaceFeeConservative: 9,
    marketplaceFeeOptimistic: 24,
    whitelabelClientsConservative: 1,
    whitelabelClientsOptimistic: 4,
    whitelabelArpuInr: 4999,
    adsIapConservative: 5,
    adsIapOptimistic: 14,
  },
  {
    tierLabel: '10,000 Users',
    users: 10000,
    proConvConservative: 0.045,
    proConvOptimistic: 0.085,
    proArpuInr: 229,
    affiliatePerUserConservative: 28,
    affiliatePerUserOptimistic: 65,
    marketplaceFeeConservative: 16,
    marketplaceFeeOptimistic: 42,
    whitelabelClientsConservative: 12,
    whitelabelClientsOptimistic: 35,
    whitelabelArpuInr: 5999,
    adsIapConservative: 8,
    adsIapOptimistic: 22,
  },
  {
    tierLabel: '1,00,000 Users',
    users: 100000,
    proConvConservative: 0.055,
    proConvOptimistic: 0.095,
    proArpuInr: 259,
    affiliatePerUserConservative: 38,
    affiliatePerUserOptimistic: 88,
    marketplaceFeeConservative: 24,
    marketplaceFeeOptimistic: 60,
    whitelabelClientsConservative: 65,
    whitelabelClientsOptimistic: 180,
    whitelabelArpuInr: 7999,
    adsIapConservative: 12,
    adsIapOptimistic: 28,
  },
];

export function formatInr(amount: number): string {
  if (amount >= 10000000) {
    return `₹${(amount / 10000000).toFixed(2)} Cr`;
  }
  if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(2)} L`;
  }
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

export function formatUsdFromInr(inr: number, fxRate = 84): string {
  const usd = inr / fxRate;
  if (usd >= 1000) {
    return `$${(usd / 1000).toFixed(1)}k`;
  }
  return `$${Math.round(usd).toLocaleString('en-US')}`;
}
