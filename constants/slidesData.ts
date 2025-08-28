
import { SlideData } from '../types';
import { Slide1Visual } from '../components/visuals/Slide1Visual';
import { Slide2Visual } from '../components/visuals/Slide2Visual';
import { Slide3Visual } from '../components/visuals/Slide3Visual';
import { Slide4Visual } from '../components/visuals/Slide4Visual';
import { Slide5Visual } from '../components/visuals/Slide5Visual';
import { Slide6Visual } from '../components/visuals/Slide6Visual';
import { Slide7Visual } from '../components/visuals/Slide7Visual';
import { Slide8Visual } from '../components/visuals/Slide8Visual';
import { Slide9Visual } from '../components/visuals/Slide9Visual';
import { Slide10Visual } from '../components/visuals/Slide10Visual';
import { Slide11Visual } from '../components/visuals/Slide11Visual';
import { Slide12Visual } from '../components/visuals/Slide12Visual';
import { Slide13Visual } from '../components/visuals/Slide13Visual';
import { MarketStatsVisual } from '../components/visuals/MarketStatsVisual';
import { GrowthChart } from '../components/visuals/GrowthChart';


export const slidesData: SlideData[] = [
  {
    id: 1,
    title: 'BHABIT: Redefining Community Value',
    duration: '0:00 - 0:20',
    narration: "In the heart of Mexico's vibrant economy, a quiet revolution is taking shape. It's a movement powered not by disruption, but by respect. This is BHABIT: Redefining Community Value. Welcome to a 7-minute journey into a new kind of financial innovation—one that honors culture while removing barriers for millions.",
    Visual: Slide1Visual
  },
  {
    id: 2,
    title: 'Understanding the Market Reality',
    duration: '0:20 - 0:45',
    narration: "Mexico presents a fascinating paradox. It is a nation that is broadly connected, yet where cash remains king for daily life. This isn't a resistance to technology. It's a reflection of practical realities: income that arrives irregularly, fees that can erase thin profit margins, and most importantly, deep-rooted trust networks built around family, local markets, and neighborhoods. BHABIT begins with understanding. We respect the sophisticated, human-centered financial systems that have served communities for centuries. Our approach isn't to replace what works; it's to use technology to remove cost and friction, enhancing the tools people already trust and use.",
    Visual: Slide2Visual
  },
  {
    id: 3,
    title: 'The Market Opportunity',
    duration: '0:45 - 1:45',
    narration: "And the opportunity to serve is immense. Today's Mexico has the perfect conditions for meaningful innovation. Smartphone penetration is at a remarkable 89%, and real-time payment infrastructure already exists. However, adoption remains uneven. This gap is most visible in the tianguis and micro-retail shops that form the true backbone of local commerce. Consider the scale: over 64 billion dollars in remittances flow into Mexico annually. Yet, 51% of the population remains unbanked, shut out from the formal financial system. This landscape, combined with a clear and deliberate regulatory framework, creates a unique strategic window. It gives us the time to do this right: to build partnerships, establish genuine trust, and demonstrate undeniable value before scaling.",
    Visual: MarketStatsVisual,
    data: {
      smartphoneUsers: 89,
      cashTransactions: 70,
      trustLocalNetworks: 85,
      digitalAdoption: 45
    }
  },
  {
    id: 4,
    title: 'The BHABIT Platform',
    duration: '1:45 - 2:30',
    narration: "This brings us to the BHABIT platform. It is a compliance-first payment and credit ecosystem, designed from the ground up for the realities of the Mexican market. Our digital wallet uses smart accounts to enable seamless and instant QR code or NFC payments. Critically, we feature a model with sponsored transaction fees to remove barriers to adoption. Your money is always safe, even if you lose your phone, thanks to secure account recovery. Through our integration with Flexa, every payment is authorized instantly and backed by collateral, which completely eliminates the risk of chargebacks for merchants while protecting sensitive user data. And every fee is transparent, with clear, on-screen disclosure before any transaction.",
    Visual: Slide4Visual
  },
  {
    id: 5,
    title: 'Merchant Experience',
    duration: '2:30 - 3:20',
    narration: "For merchants, the experience is designed to feel familiar, yet fundamentally better. Onboarding is efficient, allowing a merchant to complete a tiered KYC process and generate a QR code to accept payments in minutes. The transaction itself maintains the face-to-face pattern that builds local relationships, but we enhance it with safety and transparency. The benefits are immediate. Merchants see their net settlement amount upfront—no hidden MDR surprises. They have flexible options to cash out at thousands of retail locations, or for those comfortable with digital tools, to hold and manage their balance. We recognize that trust in digital finance is a journey, and our platform meets merchants wherever they are on that path.",
    Visual: Slide5Visual
  },
  {
    id: 6,
    title: 'Cross-Border Remittances',
    duration: '3:20 - 4:00',
    narration: "Nowhere is the need for change more clear than in cross-border remittances. Families wait days for funds to arrive, paying fees of 7 to 10 percent. With BHABIT, international transfers arrive immediately. That money can be spent the very same day. Our fee is just half a percent. All fee structures and foreign exchange rates are displayed with complete transparency before confirmation. For households that depend on these regular transfers, this clarity and reliability is just as important as the speed. We’re not just making it cheaper; we’re making it dependable, putting billions of dollars back into the hands of Mexican families.",
    Visual: Slide6Visual
  },
  {
    id: 7,
    title: 'Credit and Working Capital',
    duration: '4:00 - 4:40',
    narration: "Financial inclusion isn't just about payments; it's about access to capital for growth. Informal lending rates can range from 60 to 120% APR, trapping small businesses in a cycle of debt. BHABIT offers access to growth capital with fair, transparent rates between 15 and 20%. Our underwriting is different. Instead of relying on abstract credit scores, we look at real, observable business metrics: transaction history, operational tenure, and even seasonal patterns. Repayments are automated from transaction settlements, creating predictable cash flow for the borrower. As a merchant demonstrates a healthy repayment history, their credit limit can grow. It is a respectful, documented, and empowering path to financial stability.",
    Visual: Slide7Visual
  },
  {
    id: 8,
    title: 'Practical Tools and Support',
    duration: '4:40 - 5:10',
    narration: "We are more than just a wallet; we are a partner for growth. The BHABIT application functions as a comprehensive Point-of-Sale system, generating professional receipts and daily summaries. But true support means being there when it matters most. Our platform is designed for real market conditions, with offline-tolerant functionality for unreliable connections. Our support is localized, with educational content in Mexican Spanish and help available through the channels people already use: phone, WhatsApp, and in-person.",
    Visual: Slide8Visual
  },
  {
    id: 9,
    title: 'Cultural Integration and Governance',
    duration: '5:10 - 5:50',
    narration: "This is the heart of our philosophy. Technology must serve culture, not the other way around. BHABIT digitizes existing community financial practices like traditional tandas without disrupting their social foundations. With digital transparency and automated reminders, these vital savings circles can operate more efficiently while preserving the essential social structures that make them effective. We achieve this through a network of neighborhood ambassadors who provide local support, and governance structures that ensure regional voices are heard. We believe that personal relationships are central, and technology must always be an enabling layer, not a replacement.",
    Visual: Slide9Visual
  },
  {
    id: 10,
    title: 'Compliance and Security',
    duration: '5:50 - 6:20',
    narration: "Trust is built on a foundation of security and integrity. BHABIT is built to align with Mexico's IFPE framework for fintech authorization, ensuring a clear and compliant path forward. Our operations are built on strict controls, including tiered KYC and KYB processes, robust AML and sanctions screening, and full compliance with data retention laws. Flexa's collateral model provides a revolutionary benefit: it eliminates chargebacks and drastically reduces fraud exposure at the point of sale, protecting both the customer and the merchant. Through transparent reporting and thorough testing, we ensure our system is not only reliable, but fully compliant.",
    Visual: Slide10Visual
  },
  {
    id: 11,
    title: 'Implementation Strategy',
    duration: '6:20 - 6:50',
    narration: "Our expansion will be as measured and thoughtful as our design. Phase one targets specific districts in Mexico City with high micro-retail density. Our goal over the first 6 to 12 months is to onboard 2,000 merchants and 20,000 active wallets. This initial phase will focus on retail cash-point integration, building our merchant network, and driving wallet adoption. Success will be measured by clear metrics: user activation and retention, payment processing speed, and our share of wallet in these target neighborhoods. This is how we'll demonstrate value and build a sustainable foundation for growth.",
    Visual: Slide11Visual
  },
  {
    id: 12,
    title: 'Value Proposition Summary',
    duration: '6:50 - 7:00+',
    narration: "So, to summarize our value proposition: BHABIT is transforming connectivity into true financial inclusion. We deliver instant, guaranteed payments with fair, transparent fees, reducing costs by 50 to 80 percent. We provide access to credit that is tied to real business activity, not abstract scores. Our approach prioritizes trust-building and cultural respect over rapid, disruptive change. The goal is to make everyday financial services cheaper, faster, and safer through measured, sustainable innovation. We are not just building a product. We are...",
    Visual: Slide12Visual
  },
  {
    id: 13,
    title: 'Building financial bridges, not barriers.',
    duration: '',
    narration: "Thank you.",
    Visual: Slide13Visual
  },
  {
    id: 14,
    title: 'Growth Projections',
    duration: '7:00 - 7:30',
    narration: "Looking ahead, our growth projections show tremendous potential. Within the first year, we anticipate reaching 50,000 active users and 5,000 merchant partners. By year two, these numbers grow to 200,000 users and 15,000 merchants. Our transaction volume is projected to reach 100 million dollars in year one, growing to over 500 million dollars by year three. These projections are built on conservative estimates and demonstrate the scalability of our platform.",
    Visual: GrowthChart,
    data: {
      title: "BHABIT Growth Trajectory",
      data: [
        { label: "Year 1", value: 35, color: "emerald" },
        { label: "Year 2", value: 65, color: "teal" },
        { label: "Year 3", value: 85, color: "cyan" }
      ]
    }
  },
];
