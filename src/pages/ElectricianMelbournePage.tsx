import TradePage, { TradePageConfig } from "./TradePage"

const cfg: TradePageConfig = {
  trade: "Electrician",
  tradePlural: "Electricians",
  metaTitle: "Electrician Lead Generation Melbourne | Momentum Group Marketing",
  metaDesc: "We help Melbourne electricians generate consistent inbound work through targeted lead generation systems. Free strategy call for Melbourne electricians.",
  heroHeadline: "Electrician Lead Generation Melbourne That Delivers Real Work",
  heroSub: "We help Melbourne electricians generate more consistent inbound enquiries — residential, commercial, and renovation work — without relying solely on referrals.",
  trustLine: "Serving electricians across Melbourne, Inner North, Bayside, the East, and Greater Melbourne",
  problemHeadline: "Melbourne Electricians Are Missing\nThe Majority Of Available Local Jobs",
  problemIntro: "Melbourne homeowners and businesses search for electricians online constantly — switchboard upgrades, EV charger installations, renovation fit-outs, commercial work. If you're not visible when they search, a competitor gets that job. Electricians who rely on referrals alone leave the majority of Melbourne's market untouched.",
  problemCards: [
    { n: "01", t: "Not Showing On Melbourne Google", d: "When someone in Hawthorn, Doncaster, or Werribee searches 'electrician near me', you need to be in the top three results. If you're not, you don't exist to that customer." },
    { n: "02", t: "Referrals Aren't Scalable", d: "You can't predict or control referral volume. Without a consistent lead generation system targeting Melbourne specifically, you'll always be at the mercy of other people's recommendations." },
    { n: "03", t: "Missing High-Value Melbourne Work", d: "Melbourne's renovation and commercial market is booming. Without targeted lead generation, you miss the EV charger installs, switchboard upgrades, and commercial fit-outs that generate real margins." },
  ],
  whatWeDoHeadline: "Electrician Lead Generation Melbourne —\nConsistent Work Across The City",
  whatWeDoSub: "We create and manage the complete electrician lead generation system for Melbourne — so you stay busy with the kind of work you actually want, from the Inner suburbs to the outer ring.",
  services: [
    { icon: "📍", title: "Melbourne Local SEO & Maps", body: "We rank your electrical business at the top of Google and Google Maps for Melbourne electrician searches — covering the CBD, Inner North, East, South East, Bayside, and Western suburbs." },
    { icon: "🎯", title: "Google Ads for Melbourne Electricians", body: "Targeted Google Ads that reach Melbourne residents and businesses actively searching for an electrician right now — high-intent leads that call, not passive browsers." },
    { icon: "🌐", title: "High-Converting Landing Pages", body: "Professional landing pages built specifically for Melbourne electricians — mobile-optimised, trust-focused, and designed to turn visitors into booked jobs, not just website traffic." },
    { icon: "📈", title: "Automated Lead Follow-Up", body: "Every Melbourne enquiry gets followed up automatically until it converts. No more leads going cold while you're completing a job in Carlton or Cranbourne." },
    { icon: "⭐", title: "Review & Reputation Building", body: "Consistent 5-star Google reviews from Melbourne clients — increasing your local rankings, building instant trust, and making you the obvious choice over every competitor electrician." },
    { icon: "📊", title: "Monthly Melbourne Reporting", body: "You always know exactly how many Melbourne leads came in, what they cost, and your return on investment. Full transparency, every single month." },
  ],
  resultsStat: "8x",
  resultsStatLabel: "Average Enquiry Increase in 90 Days",
  resultsBody: "Melbourne electricians using our lead generation system average an 8x increase in inbound enquiries within 90 days. From residential callouts to commercial fit-outs — quality leads that match the work you want across Melbourne.",
  benefits: [
    "More inbound calls from Melbourne homeowners and businesses ready to book",
    "More booked jobs — EV chargers, switchboards, renovations, commercial fit-outs",
    "Consistent Melbourne work pipeline that ends the feast-or-famine cycle",
    "Rank above every competitor electrician in your Melbourne service areas",
    "Leads from Inner Melbourne, the East, Bayside, South East, and the West",
    "Lead generation that works around the clock across all Melbourne suburbs",
  ],
  processSteps: [
    { n: "01", title: "Audit", desc: "We audit your Melbourne Google presence, local SEO, competitor rankings, and any existing ads — and show you exactly where Melbourne electrician jobs are slipping through." },
    { n: "02", title: "Build & Launch", desc: "We launch your complete Melbourne lead generation system — landing pages, Google Ads, and local SEO — within 14 days, targeting the specific Melbourne suburbs you service." },
    { n: "03", title: "Scale", desc: "Consistent Melbourne enquiries start flowing in daily. We track and optimise weekly — more calls, better margins, and a pipeline that lets you plan your team ahead." },
  ],
  h2Local: "Electrician Lead Generation Across Greater Melbourne",
  localBody: "We help electricians generate more work right across Melbourne — from inner-city apartments in Southbank and Docklands, to family homes across the Eastern suburbs, Bayside, and Melbourne's outer west. We build suburb-specific lead generation systems that attract Melbourne customers exactly where you operate.",
  suburbs: ["Melbourne CBD", "Southbank", "Docklands", "Hawthorn", "Camberwell", "Doncaster", "Box Hill", "Ringwood", "Frankston", "Dandenong", "Footscray", "Sunshine", "St Kilda", "Prahran", "Northcote", "Brunswick", "Essendon", "Williamstown", "Craigieburn", "Pakenham"],
  ctaHeadline: "Melbourne Electrician Jobs Are Going\\nTo Your Competitors — Not You",
  ctaSub: "Book a free 30-minute strategy call. We'll show you exactly where you're losing Melbourne electrical jobs and give you a clear plan to start winning them back — free, no obligation.",
  canonicalPath: "/electrician-lead-generation-melbourne",
}

export default function ElectricianMelbournePage() {
  return <TradePage cfg={cfg} />
}
