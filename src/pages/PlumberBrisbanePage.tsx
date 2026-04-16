import TradePage, { TradePageConfig } from "./TradePage"

const cfg: TradePageConfig = {
  trade: "Plumber",
  tradePlural: "Plumbers",
  metaTitle: "Plumber Lead Generation Brisbane | Momentum Group Marketing",
  metaDesc: "We help Brisbane plumbers generate more calls, quote requests, and consistent work through targeted lead generation. Free strategy call for Brisbane plumbers.",
  heroHeadline: "Plumber Lead Generation Brisbane That Fills Your Books",
  heroSub: "We help Brisbane plumbing businesses generate more inbound calls and consistent work — without relying on word of mouth while competitors clean up on Google.",
  trustLine: "Serving plumbers across Brisbane, the Northside, Southside, Bayside, and South East Queensland",
  problemHeadline: "Brisbane Plumbers Are Handing Jobs\nTo Competitors They Should Be Winning",
  problemIntro: "Brisbane homeowners search for plumbers constantly — blocked drains, leaking pipes, hot water replacements, and bathroom renovations. With SEQ's rapid population growth, the number of available plumbing jobs in Brisbane is enormous. But if you're not visible on Google when they search, those jobs go to the plumbers who are.",
  problemCards: [
    { n: "01", t: "Not Ranking In Brisbane", d: "When someone in Chermside, Carindale, or Ipswich searches 'plumber near me', if you're not in the top results, you're invisible. That call goes to a better-optimised competitor every single time." },
    { n: "02", t: "Referrals Can't Scale With Brisbane's Growth", d: "Brisbane's population is booming, but referrals alone can't capture that growth. You need a lead generation system built for Brisbane's market — consistent, predictable, and scalable." },
    { n: "03", t: "No System Converting Visitors", d: "Even with some online presence, without a proper conversion system you're losing potential Brisbane customers who visit your site and leave without calling. Every one of those is a missed job." },
  ],
  whatWeDoHeadline: "Plumber Lead Generation Brisbane —\nBuilt For SEQ's Fastest-Growing Market",
  whatWeDoSub: "We build and manage the complete lead generation system for your Brisbane plumbing business — so the phone keeps ringing while you focus on delivering quality work across South East Queensland.",
  services: [
    { icon: "📍", title: "Brisbane Local SEO & Maps", body: "We rank your plumbing business on Google and Google Maps for Brisbane-specific searches — from the CBD and Inner Northside to the Southside, Bayside, Redlands, and Logan." },
    { icon: "🎯", title: "Google Ads for Brisbane Plumbers", body: "Targeted Google Ads campaigns that connect you with Brisbane homeowners searching for a plumber right now — emergency callouts, hot water, blocked drains, and renovation work." },
    { icon: "🌐", title: "High-Converting Landing Pages", body: "Mobile-first landing pages built to convert Brisbane visitors into calls and quote requests — with suburb-specific content and trust signals that make choosing you the obvious decision." },
    { icon: "📈", title: "Lead Follow-Up Automation", body: "Automated follow-up systems that keep every Brisbane enquiry warm until it books — so no lead goes cold while you're on a job in Fortitude Valley or Browns Plains." },
    { icon: "⭐", title: "Google Review Generation", body: "Consistent 5-star Google reviews from Brisbane customers — boosting your Maps rankings and building the trust that earns you the call over every other Brisbane plumber." },
    { icon: "📊", title: "Monthly Brisbane Reports", body: "Clear reporting every month — how many Brisbane leads were generated, what they cost, and your return on investment. No confusion, just results." },
  ],
  resultsStat: "6x",
  resultsStatLabel: "Average Lead Increase in 90 Days",
  resultsBody: "Brisbane plumbers using our lead generation systems average a 6x increase in weekly leads within the first 90 days. From emergency callouts in the CBD to renovation plumbing in the northern growth corridors — the right targeting delivers real Brisbane jobs.",
  benefits: [
    "More calls from Brisbane homeowners and property managers ready to book",
    "More quote requests for high-value Brisbane jobs — hot water, gas, renovations",
    "Consistent work pipeline across Brisbane's suburbs — no more slow weeks",
    "Rank above every competitor plumber in your Brisbane service area",
    "Leads from Brisbane's Northside, Southside, Bayside, Redlands, and Logan",
    "Your Brisbane lead generation runs 24/7 — even when you're on the tools",
  ],
  processSteps: [
    { n: "01", title: "Audit", desc: "We review your Brisbane Google presence, local competitor rankings, and any existing ads — and show you exactly where Brisbane plumbing jobs are being lost right now." },
    { n: "02", title: "Build & Launch", desc: "We build your Brisbane lead generation system — landing pages, Google Ads, local SEO — and launch within 14 days, targeting the Brisbane suburbs and corridors you work in." },
    { n: "03", title: "Scale", desc: "Consistent calls start coming in from across Brisbane. We optimise weekly — more leads, better quality jobs, and a calendar that stays full in SEQ's growing market." },
  ],
  h2Local: "Plumber Lead Generation Across Greater Brisbane",
  localBody: "We help plumbers generate more local jobs right across Greater Brisbane and South East Queensland. Whether you work across Brisbane's Northside, Southside, Bayside, the Redlands, Logan, or the Ipswich corridor — we build suburb-specific lead generation systems that attract Brisbane customers in the exact areas you service.",
  suburbs: ["Brisbane CBD", "Fortitude Valley", "New Farm", "Chermside", "Aspley", "Nundah", "Carindale", "Coorparoo", "Wynnum", "Manly", "Browns Plains", "Logan", "Sunnybank", "Moorooka", "Inala", "Ipswich", "Springfield", "Redland Bay", "Redcliffe", "Strathpine"],
  ctaHeadline: "Stop Losing Brisbane Plumbing Jobs\\nTo Your Competitors",
  ctaSub: "Book a free 30-minute strategy call. We'll audit your Brisbane online presence, identify where you're losing leads, and show you how to fix it — no fluff, no obligation.",
  canonicalPath: "/plumber-lead-generation-brisbane",
}

export default function PlumberBrisbanePage() {
  return <TradePage cfg={cfg} />
}
