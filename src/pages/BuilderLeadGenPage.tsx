import TradePage, { TradePageConfig } from "./TradePage"

const cfg: TradePageConfig = {
  trade: "Builder",
  tradePlural: "Builders",
  metaTitle: "Builder Lead Generation Australia | Momentum Group Marketing",
  metaDesc: "We help Australian builders generate high-quality project enquiries and consistent work using proven lead generation systems. Free strategy call today.",
  heroHeadline: "Builder Lead Generation Australia That Wins You More Projects",
  heroSub: "We help builders across Australia attract better clients and more project enquiries consistently — so you can stop chasing work and start building the business you deserve.",
  trustLine: "Serving builders across Sydney, Melbourne, Brisbane, Perth, Adelaide, and all of Australia",
  problemHeadline: "Australian Builders Struggle To Win\nThe High-Value Projects They Deserve",
  problemIntro: "Australia's construction and renovation market is enormous. Homeowners are searching for builders right now — for extensions, knockdown-rebuilds, and major renovations. The builders winning those projects aren't the best tradies. They're the most visible online.",
  problemCards: [
    { n: "01", t: "Right Clients Can't Find You", d: "Serious clients with real renovation and build budgets research online before making a single call. If your presence is weak or non-existent, you're eliminated before the conversation starts." },
    { n: "02", t: "Wrong Clients, Wrong Margins", d: "Without targeted lead generation, you attract budget shoppers and time-wasters who haggle on price. Proper targeting puts you in front of clients who understand value and have the budget to match." },
    { n: "03", t: "Inconsistent Project Pipeline", d: "Projects finish, referrals slow, and suddenly the next job isn't lined up. You need a lead generation system that creates a consistent flow of project enquiries — regardless of what referrals do." },
  ],
  whatWeDoHeadline: "Lead Generation That Attracts\nPremium Building Clients Across Australia",
  whatWeDoSub: "We build and manage the complete lead generation system for your building business — attracting serious clients for renovations, extensions, new builds, and commercial projects anywhere in Australia.",
  services: [
    { icon: "📍", title: "Local SEO & Google Maps", body: "We get your building business ranking on Google for renovation and construction searches in your area — whether you're in Sydney, Melbourne, Brisbane, Perth, Adelaide, or anywhere across Australia." },
    { icon: "🎯", title: "Google Ads for Builders", body: "We run targeted Google Ads that reach homeowners actively planning a renovation or new build right now — at the exact moment they're ready to enquire, not just browsing." },
    { icon: "🌐", title: "High-Converting Landing Pages", body: "Professional landing pages that showcase your work, build credibility, and convert visitors into serious project enquiries — designed to attract clients with real budgets." },
    { icon: "📈", title: "Lead Qualification & Follow-Up", body: "We build automated systems that qualify leads and follow up every enquiry until it converts — so you only spend time quoting clients actually worth working with." },
    { icon: "⭐", title: "Portfolio & Trust Building", body: "We help you showcase your best projects, generate powerful testimonials, and build the kind of online reputation that makes premium clients choose you over every other builder." },
    { icon: "📊", title: "Monthly ROI Reporting", body: "You know exactly which channels are generating project enquiries, what each lead costs, and what your return on investment is — complete transparency every month." },
  ],
  resultsStat: "5x",
  resultsStatLabel: "Average Enquiry Increase in 90 Days",
  resultsBody: "Builders using our lead generation systems average a 5x increase in quality project enquiries within 90 days. From renovations to knockdown-rebuilds — the right targeting delivers the right clients, wherever you build in Australia.",
  benefits: [
    "More enquiries from serious clients with real renovation and build budgets",
    "More quote requests for extensions, knockdown-rebuilds, and commercial projects",
    "Consistent project pipeline — plan your team and resources with confidence",
    "Stop competing on price and attract clients who value quality over cost",
    "Rank above every competitor builder in your service area",
    "Lead generation that works across every city and state in Australia",
  ],
  processSteps: [
    { n: "01", title: "Audit", desc: "We audit your current digital presence, competitor rankings, and any existing ads — and identify exactly what's stopping high-value renovation and build clients from finding you." },
    { n: "02", title: "Build & Launch", desc: "We launch your complete lead generation system — landing pages, Google Ads, local SEO, and lead nurturing — within 14 days, targeting your ideal clients in your areas." },
    { n: "03", title: "Scale", desc: "Quality project enquiries start arriving consistently. We refine targeting, increase average job value, and help you build a pipeline that attracts Australia's best building projects." },
  ],
  h2Local: "Builder Lead Generation Across All Of Australia",
  localBody: "We work with builders right across Australia — from luxury renovations in Sydney's Eastern Suburbs and Melbourne's inner suburbs, to large-scale extensions and new builds across Brisbane, Perth, Adelaide, and everywhere in between. We build location-specific lead generation systems that attract the right clients in the areas where you do your best work.",
  suburbs: ["Sydney", "Melbourne", "Brisbane", "Perth", "Adelaide", "Gold Coast", "Canberra", "Newcastle", "Wollongong", "Geelong", "Hobart", "Darwin", "Townsville", "Cairns", "Sunshine Coast", "Central Coast", "Parramatta", "Blacktown", "Penrith", "Liverpool"],
  ctaHeadline: "Stop Losing Projects To Builders\nWho Market Better Than You",
  ctaSub: "Book a free 30-minute strategy call. We'll review your current marketing, show you the exact projects you're missing, and give you a clear plan to start winning them — free, no obligation.",
  canonicalPath: "/builder-lead-generation-sydney",
}

export default function BuilderLeadGenPage() {
  return <TradePage cfg={cfg} />
}
