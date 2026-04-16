import TradePage, { TradePageConfig } from "./TradePage"

const cfg: TradePageConfig = {
  trade: "Builder",
  tradePlural: "Builders",
  metaTitle: "Builder Lead Generation Melbourne | Momentum Group Marketing",
  metaDesc: "We help Melbourne builders attract high-quality renovation and construction clients through targeted lead generation. Free strategy call for Melbourne builders.",
  heroHeadline: "Builder Lead Generation Melbourne That Wins You Premium Projects",
  heroSub: "We help Melbourne builders attract serious renovation and construction clients consistently — so you fill your project pipeline with work that actually pays, not tyre-kickers.",
  trustLine: "Serving builders across Melbourne's Inner Suburbs, Bayside, the East, and Greater Melbourne",
  problemHeadline: "Melbourne Builders Are Losing Premium\nProjects To Better-Marketed Competitors",
  problemIntro: "Melbourne's renovation and construction market is one of the most active in Australia. Homeowners are planning extensions, knockdown-rebuilds, and major renovations right now. The builders winning those projects aren't always the best — they're the most visible online when Melbourne homeowners go searching.",
  problemCards: [
    { n: "01", t: "Invisible To Melbourne's Best Clients", d: "Melbourne homeowners with serious renovation budgets research multiple builders online before contacting anyone. If your online presence is weak, you're eliminated from the shortlist before they pick up the phone." },
    { n: "02", t: "Wrong Projects, Wrong Margins", d: "Without targeted lead generation, you attract price-shoppers instead of clients who value quality. Melbourne's premium suburbs are full of clients with real budgets — the right system puts you in front of them." },
    { n: "03", t: "Unpredictable Project Pipeline", d: "Referrals dry up between projects. Melbourne builders need a consistent inbound enquiry system that keeps new projects lined up while you're on site — not scrambling when one finishes." },
  ],
  whatWeDoHeadline: "Builder Lead Generation Melbourne —\nAttract Premium Clients Across The City",
  whatWeDoSub: "We build and manage the complete lead generation system for your Melbourne building business — attracting serious clients for extensions, renovations, knockdown-rebuilds, and commercial projects.",
  services: [
    { icon: "📍", title: "Melbourne Local SEO & Maps", body: "We rank your building business on Google for Melbourne renovation and construction searches — targeting premium suburbs like Brighton, Hawthorn, Kew, Toorak, and across Greater Melbourne." },
    { icon: "🎯", title: "Google Ads for Melbourne Builders", body: "Targeted Google Ads that reach Melbourne homeowners actively planning a renovation or new build — at the moment they're ready to enquire, not just passively browsing." },
    { icon: "🌐", title: "High-Converting Project Pages", body: "Professional landing pages that showcase your Melbourne projects, build credibility, and convert serious clients into quote requests — designed to attract the budgets your business deserves." },
    { icon: "📈", title: "Lead Qualification & Nurturing", body: "Automated systems that qualify and nurture every Melbourne enquiry until it converts — so you only spend time quoting clients who are genuinely ready to build." },
    { icon: "⭐", title: "Portfolio & Trust Building", body: "We help showcase your best Melbourne projects and generate powerful testimonials — building the online reputation that makes premium clients choose you over every other builder in the area." },
    { icon: "📊", title: "Monthly ROI Reports", body: "Full visibility on which channels are generating Melbourne project enquiries, what each lead costs, and your return on investment — complete transparency every month." },
  ],
  resultsStat: "5x",
  resultsStatLabel: "Average Project Enquiry Increase in 90 Days",
  resultsBody: "Melbourne builders using our lead generation systems average a 5x increase in quality project enquiries within 90 days. From Bayside extensions to inner-city knockdown-rebuilds — the right targeting delivers Melbourne's best clients.",
  benefits: [
    "More enquiries from Melbourne homeowners with real renovation and build budgets",
    "More quote requests for extensions, knockdown-rebuilds, and commercial projects",
    "Consistent Melbourne project pipeline — plan your team and suppliers with confidence",
    "Stop competing on price and attract Melbourne clients who value quality",
    "Rank above every competitor builder across your Melbourne service areas",
    "Lead generation covering Inner Melbourne, Bayside, the East, and outer suburbs",
  ],
  processSteps: [
    { n: "01", title: "Audit", desc: "We audit your Melbourne digital presence, competitor rankings, and current ads — and identify what's stopping premium Melbourne renovation clients from finding and choosing you." },
    { n: "02", title: "Build & Launch", desc: "We launch your complete Melbourne lead generation system — landing pages, Google Ads, and local SEO — within 14 days, targeting the Melbourne suburbs where your ideal clients live." },
    { n: "03", title: "Scale", desc: "Quality Melbourne project enquiries start arriving consistently. We refine targeting to increase average project value and help you build a pipeline of Melbourne's best renovation jobs." },
  ],
  h2Local: "Builder Lead Generation Across Greater Melbourne",
  localBody: "We work with Melbourne builders targeting renovations and new builds right across the city — from luxury extensions in Hawthorn, Brighton, and Toorak, to larger builds across Melbourne's Eastern suburbs, Bayside, and the inner North. We build suburb-specific lead generation systems that attract clients with real Melbourne renovation budgets.",
  suburbs: ["Brighton", "Hawthorn", "Toorak", "Kew", "Camberwell", "South Yarra", "St Kilda", "Prahran", "Richmond", "Fitzroy", "Northcote", "Williamstown", "Essendon", "Doncaster", "Box Hill", "Glen Waverley", "Frankston", "Ringwood", "Moorabbin", "Malvern"],
  ctaHeadline: "Stop Losing Melbourne Projects\\nTo Builders Who Market Better",
  ctaSub: "Book a free 30-minute strategy call. We'll review your Melbourne marketing, show you the projects you're missing, and give you a clear plan to start winning them — free, no obligation.",
  canonicalPath: "/builder-lead-generation-melbourne",
}

export default function BuilderMelbournePage() {
  return <TradePage cfg={cfg} />
}
