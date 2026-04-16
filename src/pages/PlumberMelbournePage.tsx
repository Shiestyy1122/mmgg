import TradePage, { TradePageConfig } from "./TradePage"

const cfg: TradePageConfig = {
  trade: "Plumber",
  tradePlural: "Plumbers",
  metaTitle: "Plumber Lead Generation Melbourne | Momentum Group Marketing",
  metaDesc: "We help Melbourne plumbers get more calls, quote requests, and consistent work through targeted lead generation. Free strategy call for Melbourne plumbers.",
  heroHeadline: "Plumber Lead Generation Melbourne That Keeps You Booked",
  heroSub: "We help Melbourne plumbing businesses generate more inbound calls and quote requests — consistently, without relying on word of mouth or slow referrals.",
  trustLine: "Serving plumbers across Melbourne, the Inner Suburbs, Bayside, the West, and Greater Melbourne",
  problemHeadline: "Melbourne Plumbers Are Losing Jobs\nEvery Day To Better-Marketed Competitors",
  problemIntro: "Melbourne homeowners search for plumbers online multiple times a day. Emergency callouts, hot water replacements, bathroom renovations — if you're not at the top of Google when they search, a competitor gets that call. Most Melbourne plumbers rely on word of mouth and miss the bulk of available local work.",
  problemCards: [
    { n: "01", t: "Not Ranking In Melbourne", d: "When someone in Richmond, Fitzroy, or Frankston searches 'plumber near me', if you're not in the top results, you simply don't exist. That job goes to a better-marketed plumber every time." },
    { n: "02", t: "No Predictable Lead Flow", d: "Word of mouth fluctuates with the seasons. Without a system generating consistent inbound leads across Melbourne, your pipeline dries up and you're chasing work instead of doing it." },
    { n: "03", t: "Nothing Converting Traffic", d: "Even if people find you online, weak pages with no clear offer lose them immediately. You need a conversion system built specifically for Melbourne plumbing customers." },
  ],
  whatWeDoHeadline: "Plumber Lead Generation Melbourne —\nBuilt To Fill Your Calendar Year-Round",
  whatWeDoSub: "We build and manage the complete lead generation system for your Melbourne plumbing business — so you can focus on the tools while we keep the calls coming in.",
  services: [
    { icon: "📍", title: "Melbourne Local SEO & Maps", body: "We rank your plumbing business on Google and Google Maps for Melbourne-specific searches — from the CBD and Inner North to the South East corridor and the Western suburbs." },
    { icon: "🎯", title: "Google Ads for Melbourne Plumbers", body: "Targeted Google Ads campaigns that put you in front of Melbourne homeowners searching for a plumber right now — emergency callouts, hot water, gas fitting, and renovation work." },
    { icon: "🌐", title: "High-Converting Landing Pages", body: "Professional, mobile-first landing pages built to turn Melbourne visitors into calls and quote requests. Clear CTAs, trust signals, and suburb-specific content that converts." },
    { icon: "📈", title: "Lead Nurturing & Follow-Up", body: "Automated follow-up systems that keep every Melbourne enquiry warm until it books — so no lead goes cold while you're on a job in Toorak or Dandenong." },
    { icon: "⭐", title: "Google Review Generation", body: "We build systems that consistently generate 5-star reviews from your Melbourne customers — boosting your Maps ranking and building the trust that makes them call you first." },
    { icon: "📊", title: "Monthly Performance Reports", body: "Full transparency on how many Melbourne leads we're generating, what they cost, and your ROI — every single month. No guessing, just results." },
  ],
  resultsStat: "6x",
  resultsStatLabel: "Average Lead Increase in 90 Days",
  resultsBody: "Melbourne plumbers using our lead generation systems average a 6x increase in weekly leads within the first 90 days. Emergency callouts, hot water systems, gas fitting — the right targeting delivers the right Melbourne jobs.",
  benefits: [
    "More calls from Melbourne homeowners and property managers ready to book",
    "More quote requests for high-value Melbourne jobs — hot water, gas, renovations",
    "Consistent work pipeline across Melbourne's suburbs — no more slow weeks",
    "Rank above every competitor plumber in your Melbourne service area",
    "Leads from Inner Melbourne, Bayside, the East, South East, and the West",
    "Your Melbourne lead generation runs 24/7 — even when you're on the tools",
  ],
  processSteps: [
    { n: "01", title: "Audit", desc: "We review your current Google presence, Melbourne competitor rankings, and any existing ads — and identify exactly where you're losing Melbourne plumbing jobs right now." },
    { n: "02", title: "Build & Launch", desc: "We build your Melbourne lead generation system — landing pages, Google Ads, local SEO — and launch within 14 days, targeting the suburbs you work in across Melbourne." },
    { n: "03", title: "Scale", desc: "Consistent calls start flowing in from across Melbourne. We optimise weekly — more leads, better quality jobs, and a calendar that stays full all year round." },
  ],
  h2Local: "Plumber Lead Generation Across Greater Melbourne",
  localBody: "We help plumbers generate more local jobs right across Melbourne and its surrounding suburbs. Whether you service the Inner North, Bayside, the South East, the West, or anywhere in between — we build location-specific lead generation systems that attract customers in the exact Melbourne suburbs you work in.",
  suburbs: ["Melbourne CBD", "Fitzroy", "Richmond", "Collingwood", "St Kilda", "South Yarra", "Toorak", "Brighton", "Frankston", "Dandenong", "Box Hill", "Ringwood", "Footscray", "Sunshine", "Werribee", "Williamstown", "Essendon", "Brunswick", "Northcote", "Coburg"],
  ctaHeadline: "Stop Losing Melbourne Plumbing Jobs\\nTo Your Competitors",
  ctaSub: "Book a free 30-minute strategy call. We'll audit your Melbourne online presence, identify exactly where you're losing leads, and show you how to fix it — no fluff, no obligation.",
  canonicalPath: "/plumber-lead-generation-melbourne",
}

export default function PlumberMelbournePage() {
  return <TradePage cfg={cfg} />
}
