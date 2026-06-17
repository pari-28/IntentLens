export interface TimelineEvent {
  time: string;
  action: string;
  platform: 'Mobile Web' | 'Desktop App' | 'Instore' | 'Mobile App' | 'Search Engine';
  rawSignals: string[];
  intentInference: string;
  impactLevel: 'low' | 'medium' | 'high';
  durationSeconds?: number;
}

export interface CustomerProfile {
  id: string;
  name: string;
  role: string;
  avatarColor: string;
  avatarText: string;
  industry: string;
  intentScore: number;
  confidenceScore: number;
  budgetRange: string;
  budgetScore: number;
  brandAffinity: string;
  affinityScore: number;
  purchaseBarrier: string;
  barrierSeverity: 'low' | 'medium' | 'high';
  barrierScore: number;
  aiRecommendation: string;
  suggestedAction: string;
  marketingChannel: string;
  timeline: TimelineEvent[];
  
  // Exact requested behavioral stats
  totalViews: number;
  comparedProductsCount: number;
  wishlistedItemsCount: number;
  revisitedCount: number;
  addedToCartCount: number;
  couponClicksCount?: number;
  signalBoost?: number;
  
  // Specific AI Preferences
  preferredColor: string;
  preferredStyle?: string;
  preferredNeckline?: string;
  reasoningSummary: string;
  reasoningDetails: string[];
}

export const SAMPLE_PROFILES: CustomerProfile[] = [
  {
    id: 'customer-a-earbuds',
    name: 'Customer A: Earbud Shopper',
    role: 'Active Runner / Tech Buyer',
    avatarColor: 'from-pink-500 to-rose-500',
    avatarText: 'EA',
    industry: 'Consumer Audio',
    intentScore: 92,
    confidenceScore: 92,
    budgetRange: '₹2000–₹3000',
    budgetScore: 90,
    brandAffinity: 'Noise, boAt',
    affinityScore: 85,
    purchaseBarrier: 'Stock limitations for Blossom Pink colorway',
    barrierSeverity: 'medium',
    barrierScore: 40,
    aiRecommendation: 'Notify customer when new pink earbuds under ₹3000 become available.',
    suggestedAction: 'Listen to push notifications & update colorway queues.',
    marketingChannel: 'WhatsApp & SMS Direct',
    
    // Exact user specs
    totalViews: 15,
    comparedProductsCount: 8,
    wishlistedItemsCount: 1,
    revisitedCount: 5,
    addedToCartCount: 0,
    
    // AI analysis items
    preferredColor: 'Pink',
    preferredStyle: 'Sport Ergonomics',
    preferredNeckline: 'N/A',
    reasoningSummary: 'Repeated visits + wishlist activity + comparison behavior indicate strong preference signals.',
    reasoningDetails: [
      'Scanned 15 general earbud listing pages spanning Noise and boAt products.',
      'Only 1 option was pink: isolated dwell time on this single variant was 145 seconds.',
      'Repeatedly focused on the pink color-swatch elements and magnified the Pink details 5 times.',
      'Added the Pink variant to wishlist while leaving comparative models in search history.',
      'Initiated direct technical comparison side-by-side with 8 alternative earbuds.'
    ],
    timeline: [
      {
        time: '02:15 PM',
        action: 'Searched "noise-cancelling earbuds boAt Noise"',
        platform: 'Search Engine',
        rawSignals: ['Typed query manually', 'Brand focus: Noise, boAt'],
        intentInference: 'Targeted budget-friendly sports audio search setup.',
        impactLevel: 'medium'
      },
      {
        time: '02:18 PM',
        action: 'Viewed 15 earbuds under ₹2000-₹3000 filter',
        platform: 'Mobile Web',
        rawSignals: ['Set price filter: ₹2000 - ₹3000', 'Browsed 15 catalog entries'],
        intentInference: 'Evaluating price and aesthetics. Active search behavior indicating standard budget constraint.',
        impactLevel: 'low',
        durationSeconds: 120
      },
      {
        time: '02:22 PM',
        action: 'Arrived on Blossom Pink Earbud details page',
        platform: 'Mobile Web',
        rawSignals: ['Dwell time: 145s', 'Hovered pink swatch 4 times', 'Revisited Pink page 5 times'],
        intentInference: 'Significant interest spike on the Blossom Pink variant over standard black/gray colors.',
        impactLevel: 'high',
        durationSeconds: 145
      },
      {
        time: '02:24 PM',
        action: 'Triggered 8-product comparison matrix',
        platform: 'Mobile Web',
        rawSignals: ['Selected 8 alternatives side-by-side', 'Checked frequency curves and impedance levels'],
        intentInference: 'Rigorous capability matching. Comparing specs to justify purchase commitment.',
        impactLevel: 'high'
      },
      {
        time: '02:26 PM',
        action: 'Added Blossom Pink Earbud to Wishlist',
        platform: 'Mobile Web',
        rawSignals: ['Clicked heart icon on pink variant', 'Refused default dark models suggestion'],
        intentInference: 'Wishlisted pink variant serves as the absolute target choice.',
        impactLevel: 'high'
      }
    ]
  },
  {
    id: 'customer-b-fashion',
    name: 'Customer B: Dress Shopper',
    role: 'Wardrobe Stylist & E-retail Browser',
    avatarColor: 'from-cyan-500 to-blue-500',
    avatarText: 'FB',
    industry: 'Premium Catalog Apparel',
    intentScore: 95,
    confidenceScore: 96,
    budgetRange: '₹1500–₹2500',
    budgetScore: 75,
    brandAffinity: 'Multibrand Apparel',
    affinityScore: 68,
    purchaseBarrier: 'No product matches all preferences (needs pink, floral, V-neck under ₹2500)',
    barrierSeverity: 'high',
    barrierScore: 80,
    aiRecommendation: 'Show newly arrived floral V-neck dresses within budget.',
    suggestedAction: 'Inject customized V-neck floral recommendation widgets on their next catalog refresh.',
    marketingChannel: 'In-App Live Stream Overlay & Push',
    
    // Exact user specs
    totalViews: 120,
    comparedProductsCount: 5,
    wishlistedItemsCount: 12,
    revisitedCount: 7,
    addedToCartCount: 2,
    
    // AI analysis items
    preferredColor: 'Pink',
    preferredStyle: 'Floral',
    preferredNeckline: 'V-Neck',
    reasoningSummary: 'Multiple cart additions + extensive wishlist items + 7 returns on a single item reveal a search for specific matching features.',
    reasoningDetails: [
      'Scanned an extensive catalog of 120 lightweight dresses, showing high exploration density.',
      'Returned to one specific dress (Pink Floral V-Neck Midi) 7 times in 24 hours without purchase.',
      'Added 2 dresses to active checkout cart but abandoned at neckline or color specification drop.',
      'Wishlisted 12 alternate floral-patterned dresses as alternative style hedges.',
      'Pricing exploration focused squarely on product options between ₹1500 and ₹2500.'
    ],
    timeline: [
      {
        time: 'Yesterday',
        action: 'Browsed 120 dress styles in catalog feed',
        platform: 'Search Engine',
        rawSignals: ['Scrolled 8 listing pages', 'Filtered: "Midi length" and "Floral Pattern"'],
        intentInference: 'Extensive style exploration looking for lightweight floral prints.',
        impactLevel: 'medium'
      },
      {
        time: '10:15 AM',
        action: 'Returned to Pink Floral Dress for the 7th time',
        platform: 'Desktop App',
        rawSignals: ['Dwell time: 210s', 'Flipped through all images', 'Scrolled directly to fabric weave details'],
        intentInference: 'High specific affinity. Style preference is pink floral pattern.',
        impactLevel: 'high',
        durationSeconds: 210
      },
      {
        time: '10:18 AM',
        action: 'Added 2 separate floral dresses to Cart',
        platform: 'Desktop App',
        rawSignals: ['Clicked add to cart for 2 items', 'Sizing reference block opened'],
        intentInference: 'High readiness to buy. Hesitating over physical fit concerns and v-neck style alignment.',
        impactLevel: 'high',
        durationSeconds: 40
      },
      {
        time: '10:22 AM',
        action: 'Wishlisted 12 alternative floral & V-neck garments',
        platform: 'Desktop App',
        rawSignals: ['Wishlisted Sapphire Linen, Pink Floral Wrap, and 10 others'],
        intentInference: 'Mitigating styling risk by looking for exact parameter matches (V-Neck, Floral, Pink).',
        impactLevel: 'high'
      },
      {
        time: '10:25 AM',
        action: 'Exited checkout page due to choice misalignment',
        platform: 'Desktop App',
        rawSignals: ['V-Neck specs were unclear', 'No perfect match under ₹2500 found'],
        intentInference: 'High shopping intent blocked by attribute gap. Feed with direct fit/promotional offer.',
        impactLevel: 'high'
      }
    ]
  },
  {
    id: 'customer-c-budget',
    name: 'Customer C: Budget Buyer',
    role: 'Thrift Collector & Discount Buyer',
    avatarColor: 'from-amber-500 to-orange-500',
    avatarText: 'BB',
    industry: 'Mass-Market General Retail',
    intentScore: 68,
    confidenceScore: 78,
    budgetRange: 'Under ₹1000',
    budgetScore: 95,
    brandAffinity: 'Mass-Market General',
    affinityScore: 45,
    purchaseBarrier: 'Friction at price barriers, high preference for coupon/discount codes',
    barrierSeverity: 'medium',
    barrierScore: 65,
    aiRecommendation: 'Offer coupon-based promotions under ₹1000.',
    suggestedAction: 'Dispatch ₹200 off voucher to trigger conversion below ₹1000 threshold.',
    marketingChannel: 'Email Coupon Blast & Web Pop-up',
    
    // Exact user specs
    totalViews: 50,
    comparedProductsCount: 15,
    wishlistedItemsCount: 5,
    revisitedCount: 12,
    addedToCartCount: 1,
    couponClicksCount: 18,
    
    // AI Preferences
    preferredColor: 'Green/Multi',
    preferredStyle: 'Value Essentials',
    preferredNeckline: 'Standard',
    reasoningSummary: 'High coupon click density + wishlist activity + budget targeting indicate extreme price sensitivity.',
    reasoningDetails: [
      'Scanned 50 mass-market products under ₹1000 category options.',
      'Attempted 18 coupon clicks and code applications looking for maximum discount values.',
      'Wishlisted 5 budget-conscious alternative products to track markdown updates.',
      'Added 1 low-cost item to active checkout cart but hesitated due to voucher expirations.',
      'Completed comparisons spanning 15 lowest-priced accessories in the catalog.'
    ],
    timeline: [
      {
        time: '11:10 AM',
        action: 'Searched "cheap dual earbuds accessories under 1000"',
        platform: 'Search Engine',
        rawSignals: ['Typed search query manually', 'Sorted by lowest price ascending'],
        intentInference: 'Targeted entry-level search setup. Heavy pricing tier emphasis.',
        impactLevel: 'medium'
      },
      {
        time: '11:15 AM',
        action: 'Viewed 50 items and clicked 18 promo links',
        platform: 'Mobile Web',
        rawSignals: ['Dwell time: 340s', 'Clicked 18 individual markdown links', 'Filtered: Under ₹1000'],
        intentInference: 'Intense coupon code hunt seeking to slash final order total below baseline.',
        impactLevel: 'high',
        durationSeconds: 340
       },
       {
        time: '11:20 AM',
        action: 'Compared 15 lowest-priced catalog entries',
        platform: 'Mobile Web',
        rawSignals: ['Checked technical comparison checkboxes for 15 budget items', 'Scrutinized warranty details'],
        intentInference: 'Extensive bargain evaluation ensuring quality match at budget threshold.',
        impactLevel: 'medium'
       },
       {
        time: '11:24 AM',
        action: 'Added 5 budget accessories to Wishlist',
        platform: 'Mobile Web',
        rawSignals: ['Clicked heart icons across 5 generic items in listing'],
        intentInference: 'Mitigating price risks by keeping multiple cheap alternative options in active view.',
        impactLevel: 'high'
       },
       {
        time: '11:28 AM',
        action: 'Added 1 Under ₹1000 model to active Cart',
        platform: 'Mobile Web',
        rawSignals: ['Added 1 item to Cart', 'Attempted entering 3 legacy coupon strings'],
        intentInference: 'Voucher error block. Checkout is stalled pending valid discount code verification.',
        impactLevel: 'high',
        durationSeconds: 65
       },
       {
        time: '11:32 AM',
        action: 'Exited checkout page during voucher lookup',
        platform: 'Mobile Web',
        rawSignals: ['Failed to retrieve functional ₹200 code', 'Left cart active in session'],
        intentInference: 'Conversion currently halted by voucher friction. Recommend coupon pop-up.',
        impactLevel: 'high'
       }
    ]
  }
];

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  colorClass: string;
  badge: string;
}
