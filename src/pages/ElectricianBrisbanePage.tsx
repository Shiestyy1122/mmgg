import TradePage, { TradePageConfig } from "./TradePage"

const cfg: TradePageConfig = {
  trade: "Electrician",
  tradePlural: "Electricians",
  metaTitle: "Electrician Leads Brisbane | Momentum Group Marketing",
  metaDesc: "We help Brisbane electricians generate consistent inbound leads and more booked work through targeted lead generation systems. Free strategy call today.",
  heroHeadline: "Electrician Leads Brisbane — More Calls, More Booked Work",
  heroSub: "We help Brisbane electricians generate consistent inbound leads and booked work — from residential callouts to commercial projects — without chasing referrals or quoting dead-end jobs.",
  trustLine: "Serving electricians across Brisbane, the Northside, Southside, the Redlands, and South East Queensland",
  problemHeadline: "Brisbane Electricians Miss Thousands Of\nOnline Jobs They Never Even Know Exist",
  problemIntro: "Brisbane and South East Queensland's growth is creating enormous demand for electrical work — new builds, EV charger installations, switchboard upgrades, and commercial fit-outs. Brisbane electricians who aren't visible on Google are handing all of that work to competitors who are.",
  problemCards: [
    { n: "01", t: "Missing Brisbane's Google Traffic", d: "Brisbane homeowners and developers search for electricians online before making a single call. If you don't rank for Brisbane electrician searches, you miss every one of those enquiries — daily." },
    { n: "02", t: "Referrals Don't Scale With SEQ Growth", d: "South East Queensland is one of Australia's fastest-growing markets, but referrals can't capture that growth. Only a targeted digital lead generation system can turn Brisbane's boom into booked jobs for you." },
    { n: "03", t: "Missing High-Value Brisbane Projects", d: "EV charger installs, solar connections, commercial fit-outs — Brisbane's best-paying electrical work goes to electricians with strong online visibility. Without targeted lead generation, those jobs go elsewhere." },
  ],
  whatWeDoHeadline: "Electrician Lead Generation Brisbane —\nCapture SEQ's Growing Market",
  whatWeDoSub: "We build and manage the complete lead generation system for Brisbane electricians — so you capture South East Queensland's demand for electrical work, not just the overflow that referrals provide.",
  services: [
    { icon: "📍", title: "Brisbane Local SEO & Maps", body: "We rank your electrical business on Google and Google Maps for Brisbane-specific searches — covering the CBD, inner-city, Northside, Southside, Redlands, and Greater Brisbane." },
    { icon: "🎯", title: "Google Ads for Brisbane Electricians", body: "Targeted Google Ads campaigns connecting you with Brisbane homeowners and businesses searching for an electrician right now — high-intent leads that convert to booked work." },
    { icon: "🌐", title: "High-Converting Landing Pages", body: "Fast, professional landing pages built for Brisbane electricians — optimised for the Brisbane market, mobile-first, and engineered to turn visitors into inbound calls and bookings." },
    { icon: "📈", title: "Automated Lead Follow-Up", body: "Every Brisbane enquiry gets followed up automatically until it converts. No leads go cold while you're completing a job in Paddington or completing a commercial fit-out in the Valley." },
    { icon: "⭐", title: "Brisbane Review Generation", body: "Consistent 5-star Google reviews from Brisbane clients — increasing your local search rankings, building credibility, and making you the first call for Brisbane electrical work." },
    { icon: "📊", title: "Monthly Brisbane Reporting", body: "Transparent reporting every month on your Brisbane leads, costs, and ROI. You always know exactly what your marketing investment is returning." },
  ],
  resultsStat: "8x",
  resultsStatLabel: "Average Enquiry Increase in 90 Days",
  resultsBody: "Brisbane electricians using our lead generation systems average an 8x increase in inbound enquiries within 90 days. From residential callouts to commercial projects in South East Queensland — quality Brisbane leads that match the work you want.",
  benefits: [
    "More inbound calls from Brisbane homeowners and businesses ready to book",
    "More booked jobs — EV chargers, switchboards, renovations, commercial work",
    "Consistent Brisbane lead flow that ends unpredictable dry spells",
    "Rank above every competitor electrician in your Brisbane service areas",
    "Leads from Brisbane CBD, Northside, Southside, Redlands, and Logan",
    "Lead generation that works 24/7 across all Brisbane and SEQ suburbs",
  ],
  processSteps: [
    { n: "01", title: "Audit", desc: "We audit your Brisbane Google rankings, local SEO, competitor visibility, and any existing ads — and identify exactly where Brisbane electrician leads are being lost." },
    { n: "02", title: "Build & Launch", desc: "We launch your complete Brisbane lead generation system — landing pages, Google Ads, and local SEO — within 14 days, targeting the Brisbane suburbs and SEQ areas you service." },
    { n: "03", title: "Scale", desc: "Consistent Brisbane enquiries start flowing in daily. We track, test, and optimise every week — more calls, higher-value jobs, and a pipeline that grows with Brisbane's market." },
  ],
  h2Local: "Electrician Lead Generation Across Greater Brisbane",
  localBody: "We help electricians generate more work right across Brisbane and South East Queensland — from inner-city apartments in the CBD and Fortitude Valley, to family homes across the Northside, Southside, the Redlands, Logan, and Brisbane's rapidly growing outer corridors. We build suburb-specific lead generation systems that attract Brisbane's best electrical clients.",
  suburbs: ["Brisbane CBD", "Fortitude Valley", "New Farm", "Paddington", "Toowong", "Chermside", "Aspley", "Nundah", "Carindale", "Coorparoo", "Wynnum", "Manly", "Sunnybank", "Logan", "Redland Bay", "Springwood", "Ipswich", "Redcliffe", "Strathpine", "North Lakes"],
  ctaHeadline: "Brisbane Electrician Jobs Are Filling\\nYour Competitors' Calendars — Not Yours",
  ctaSub: "Book a free 30-minute strategy call. We'll show you exactly where you're losing Brisbane electrical leads and give you a clear plan to start capturing them — free, no obligation.",
  canonicalPath: "/electrician-lead-generation-brisbane",
}

export default function ElectricianBrisbanePage() {
  return <TradePage cfg={cfg} />
}
