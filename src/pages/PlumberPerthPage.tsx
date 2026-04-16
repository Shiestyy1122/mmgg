import TradePage, { TradePageConfig } from "./TradePage"

const cfg: TradePageConfig = {
  trade: "Plumber",
  tradePlural: "Plumbers",
  metaTitle: "Plumber Lead Generation Perth | Momentum Group Marketing",
  metaDesc: "We help Perth plumbers generate more calls, quote requests, and consistent work through targeted lead generation systems. Free strategy call for Perth plumbers.",
  heroHeadline: "Plumber Lead Generation Perth That Keeps Your Calendar Full",
  heroSub: "We help Perth plumbing businesses generate more inbound calls and booked jobs — consistently, without relying solely on referrals in Perth's competitive trades market.",
  trustLine: "Serving plumbers across Perth, the Northern Suburbs, Southern Suburbs, Hills, and Greater Perth",
  problemHeadline: "Perth Plumbers Are Missing Out On\nThousands Of Local Jobs Every Month",
  problemIntro: "Perth homeowners search for plumbers constantly — emergency callouts, hot water systems, gas fitting, and bathroom renovations. Perth's strong property market and growing population mean there's more plumbing work available than ever. But the jobs go to the plumbers who show up on Google — not necessarily the best ones.",
  problemCards: [
    { n: "01", t: "Not Visible In Perth Searches", d: "When someone in Joondalup, Fremantle, or Armadale searches 'plumber near me', if you're not in the top three results, you're invisible. That job is gone before you ever knew it existed." },
    { n: "02", t: "Referrals Cap Your Growth", d: "Perth referrals are inconsistent and can't scale with the market. You need a lead generation system that creates predictable, consistent inbound leads specifically targeting Perth's suburbs." },
    { n: "03", t: "No Conversion System", d: "Even Perth homeowners who find you online often leave without calling. Without a proper conversion system — clear offer, trust signals, strong CTAs — you lose Perth jobs you should be winning." },
  ],
  whatWeDoHeadline: "Plumber Lead Generation Perth —\nBuilt For The City's Growing Demand",
  whatWeDoSub: "We build and manage the complete lead generation system for your Perth plumbing business — from the Northern Suburbs to Fremantle, capturing Perth's demand for quality plumbing work every day.",
  services: [
    { icon: "📍", title: "Perth Local SEO & Maps", body: "We rank your plumbing business on Google and Google Maps for Perth-specific searches — covering the Northern Suburbs, Southern suburbs, the Hills, Fremantle, and Greater Perth." },
    { icon: "🎯", title: "Google Ads for Perth Plumbers", body: "Targeted Google Ads that put you in front of Perth homeowners searching for a plumber right now — blocked drains, hot water systems, gas fitting, and renovation plumbing." },
    { icon: "🌐", title: "High-Converting Perth Landing Pages", body: "Mobile-first landing pages built for Perth plumbers — suburb-specific content, clear trust signals, and a conversion-focused layout that turns Perth visitors into inbound calls." },
    { icon: "📈", title: "Lead Follow-Up Automation", body: "Automated follow-up systems that keep every Perth enquiry warm until it converts — so no lead goes cold while you're working in Mandurah or the Swan Valley." },
    { icon: "⭐", title: "Perth Review Generation", body: "Consistent 5-star Google reviews from Perth customers — boosting your Maps rankings across the city and building the credibility that earns you more Perth plumbing calls." },
    { icon: "📊", title: "Monthly Perth Reports", body: "Transparent reporting every month on Perth leads generated, cost per lead, and ROI. You always know exactly what your marketing is delivering." },
  ],
  resultsStat: "6x",
  resultsStatLabel: "Average Lead Increase in 90 Days",
  resultsBody: "Perth plumbers using our lead generation systems average a 6x increase in weekly leads within the first 90 days. From emergency callouts in the Northern Suburbs to renovation plumbing in the Southern Suburbs — the right system delivers real Perth jobs.",
  benefits: [
    "More calls from Perth homeowners and property managers ready to book",
    "More quote requests for high-value Perth jobs — hot water, gas, renovations",
    "Consistent work pipeline across Perth's suburbs — no more slow weeks",
    "Rank above every competitor plumber in your Perth service areas",
    "Leads from the Northern Suburbs, Southern Suburbs, Hills, and Fremantle",
    "Your Perth lead generation runs 24/7 — even while you're on the tools",
  ],
  processSteps: [
    { n: "01", title: "Audit", desc: "We review your Perth Google presence, local competitor rankings, and any existing ads — and identify exactly where Perth plumbing jobs are slipping through right now." },
    { n: "02", title: "Build & Launch", desc: "We build your Perth lead generation system — landing pages, Google Ads, local SEO — and launch within 14 days, targeting the specific Perth suburbs and areas you service." },
    { n: "03", title: "Scale", desc: "Consistent Perth leads start flowing in. We optimise weekly — more calls, better quality jobs, and a pipeline that stays full across Perth's growing housing market." },
  ],
  h2Local: "Plumber Lead Generation Across Greater Perth",
  localBody: "We help plumbers generate more local jobs right across Greater Perth and its surrounding areas. Whether you service Perth's Northern Suburbs, the Southern corridor, Fremantle, the Eastern Hills, or Mandurah — we build suburb-specific lead generation systems that attract Perth customers in the exact areas where you work.",
  suburbs: ["Perth CBD", "Fremantle", "Joondalup", "Wanneroo", "Ellenbrook", "Midland", "Armadale", "Rockingham", "Mandurah", "Cannington", "Victoria Park", "Subiaco", "Cottesloe", "Scarborough", "Balcatta", "Innaloo", "Thornlie", "Canning Vale", "Gosnells", "Kelmscott"],
  ctaHeadline: "Stop Losing Perth Plumbing Jobs\\nTo Better-Marketed Competitors",
  ctaSub: "Book a free 30-minute strategy call. We'll audit your Perth online presence, identify where you're losing leads, and show you how to fix it — no fluff, no obligation.",
  canonicalPath: "/plumber-lead-generation-perth",
}

export default function PlumberPerthPage() {
  return <TradePage cfg={cfg} />
}
