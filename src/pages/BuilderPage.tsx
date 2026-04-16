import TradePage, { TradePageConfig } from "./TradePage"

const cfg: TradePageConfig = {
  trade: "Builder",
  tradePlural: "Builders",
  metaTitle: "Builder Marketing Sydney | More Renovation & Construction Leads | MGM",
  metaDesc: "We help Sydney builders and renovation companies generate consistent high-value leads through targeted marketing, SEO, and Google Ads. Book a free strategy call today.",
  heroHeadline: "Builder Marketing Sydney That Gets You More Jobs",
  heroSub: "We help Sydney builders and renovation companies attract consistent, high-value clients — so you can stop chasing work and start choosing the projects you actually want.",
  trustLine: "50+ Sydney tradies scaled · Free strategy call · Results in 30 days or we work for free",
  problemHeadline: "Why Sydney Builders Struggle\nTo Win The Jobs They Deserve",
  problemIntro: "Sydney is one of the most active construction markets in the country. Homeowners are searching for builders every day. The problem isn't the market — it's that the right clients can't find you. And when they can't find you, they find someone else.",
  problemCards: [
    { n: "01", t: "The Right Clients Don't Find You", d: "High-value renovation and new build clients research online before picking up the phone. If your Google presence is weak, you're being filtered out before a single conversation." },
    { n: "02", t: "Wrong Jobs, Wrong Budget", d: "Without targeted marketing, you attract budget shoppers and time-wasters. The right marketing positions you for premium projects — the ones worth quoting and winning." },
    { n: "03", t: "No Consistent Pipeline", d: "Projects finish, referrals slow down, and the phone goes quiet. You need a marketing system that generates enquiries continuously — not just when things go your way." },
  ],
  whatWeDoHeadline: "Marketing That Attracts\nPremium Sydney Clients",
  whatWeDoSub: "We build the complete marketing system for your building business — attracting serious clients for renovations, extensions, new builds, and commercial projects across Sydney.",
  services: [
    { icon: "📍", title: "Local SEO & Google Maps", body: "We get your building business ranking on Google for renovation and construction searches across every Sydney area you target. More visibility means more inbound calls." },
    { icon: "🌐", title: "Lead-Generation Website", body: "We build premium websites that showcase your projects, build credibility, and convert visitors into serious enquiries — designed to attract clients who have real budgets." },
    { icon: "🎯", title: "Google Ads for Builders", body: "We run highly targeted Google Ads that put your business in front of homeowners actively planning a renovation or build right now — at the exact moment they're ready to enquire." },
    { icon: "📈", title: "Lead Qualification & Follow-Up", body: "We build systems that qualify leads automatically and follow up every enquiry until it converts — so you only spend time on clients worth quoting." },
    { icon: "⭐", title: "Portfolio & Trust Building", body: "We help you showcase your best work, collect powerful testimonials, and build the kind of online reputation that makes serious clients choose you over every other builder." },
    { icon: "📊", title: "Monthly ROI Reporting", body: "You know exactly which marketing channels are generating leads, what each lead costs, and what your return on investment is — every single month." },
  ],
  resultsStat: "5x",
  resultsStatLabel: "Average Enquiry Increase in 90 Days",
  resultsBody: "Sydney builders working with us average a 5x increase in quality enquiries within 90 days. Renovations, extensions, new builds — targeted marketing means you attract the clients with the budgets to match your skills.",
  benefits: [
    "More enquiries from serious clients with real renovation and build budgets",
    "More quote requests for extensions, knockdown-rebuilds, and commercial projects",
    "Consistent work pipeline — plan your resources and team with confidence",
    "Stop competing on price and start attracting clients who value quality",
    "Dominate Google for builder searches across your Sydney target suburbs",
    "A marketing system that generates leads while you're on site managing jobs",
  ],
  processSteps: [
    { n: "01", title: "Audit", desc: "We audit your current digital presence, analyse your competitors, and identify every gap that's stopping serious renovation and construction clients from finding you." },
    { n: "02", title: "Build & Launch", desc: "We launch your complete marketing system — premium website, Google Ads, local SEO, and lead nurturing — within 14 days, positioned to attract your ideal clients." },
    { n: "03", title: "Scale", desc: "High-value enquiries start arriving consistently. We refine your positioning, increase your average job value, and help you build a business that attracts the best projects in Sydney." },
  ],
  h2Local: "Builder Marketing Across All Of Sydney",
  localBody: "We work with builders across Greater Sydney — from luxury renovations in the Eastern Suburbs and North Shore, to large-scale extensions in the Hills District, Parramatta, and Penrith. We target your specific service area with marketing that attracts the right clients for the type of work you want to build your reputation on.",
  suburbs: ["Sydney CBD", "Parramatta", "Blacktown", "Penrith", "Liverpool", "Campbelltown", "Hornsby", "Chatswood", "Manly", "Bondi", "Sutherland", "Bankstown", "Fairfield", "Auburn", "Ryde", "Hills District", "Northern Beaches", "Inner West", "Eastern Suburbs", "South Sydney"],
  ctaHeadline: "Stop Losing Premium Projects\nTo Less Qualified Builders",
  ctaSub: "Book a free 30-minute strategy call. We'll review your current marketing, show you the exact opportunities you're missing, and give you a plan to start winning the projects you actually want.",
  canonicalPath: "/builder-website-design-sydney",
}

export default function BuilderPage() {
  return <TradePage cfg={cfg} />
}
