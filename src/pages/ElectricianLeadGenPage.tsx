import TradePage, { TradePageConfig } from "./TradePage"

const cfg: TradePageConfig = {
  trade: "Electrician",
  tradePlural: "Electricians",
  metaTitle: "Electrician Lead Generation Australia | Momentum Group Marketing",
  metaDesc: "We help Australian electricians get more consistent work, more enquiries, and more booked jobs through proven lead generation systems. Free strategy call today.",
  heroHeadline: "Electrician Lead Generation Australia That Brings You More Work",
  heroSub: "We help electricians across Australia generate more consistent work without relying on referrals alone — through proven lead generation systems that deliver real inbound calls.",
  trustLine: "Serving electricians across Sydney, Melbourne, Brisbane, Perth, Adelaide, and all of Australia",
  problemHeadline: "Australian Electricians Miss Out On\nJobs They Never Even Hear About",
  problemIntro: "Homeowners and businesses across Australia search for electricians online every day. If you're not showing up when they search, a competitor is answering that call. Electricians who rely solely on referrals are missing the majority of available jobs in their area.",
  problemCards: [
    { n: "01", t: "Invisible On Google", d: "When someone in your area searches 'electrician near me', if you're not in the top results, you simply don't exist to them. That job goes elsewhere without a second thought." },
    { n: "02", t: "Only Referrals Aren't Enough", d: "Referrals dry up, clients move on, and the phone gets quiet. You need a consistent, predictable source of inbound leads — not a system that depends on other people's goodwill." },
    { n: "03", t: "Low-Value Jobs & Time-Wasters", d: "Without targeted lead generation, you end up quoting jobs that don't match your skills or margins. The right system attracts the right clients — commercial, renovations, high-value residential." },
  ],
  whatWeDoHeadline: "Electrician Lead Generation That\nBuilds A Consistent Work Pipeline",
  whatWeDoSub: "We create and manage the complete lead generation system for your electrical business — so you can focus on the work while we keep your calendar filled with quality jobs, anywhere in Australia.",
  services: [
    { icon: "📍", title: "Local SEO & Google Maps", body: "We get your electrical business ranking at the top of Google and Google Maps for electrician searches in your service area — whether you're in Sydney, Melbourne, Brisbane, Perth, or anywhere across Australia." },
    { icon: "🎯", title: "Google Ads for Electricians", body: "We run targeted Google Ads campaigns that reach people actively searching for an electrician right now. High-intent leads that convert — not passive traffic that doesn't call." },
    { icon: "🌐", title: "High-Converting Landing Pages", body: "Fast, professional landing pages built to convert visitors into inbound calls and quote requests. Mobile-optimised and designed with trust signals that make choosing you the obvious decision." },
    { icon: "📈", title: "Lead Follow-Up Automation", body: "Automated follow-up sequences that nurture every enquiry until it books. No more leads going cold while you're on a job — every prospect stays warm until they convert." },
    { icon: "⭐", title: "Review & Reputation Building", body: "We build systems that generate 5-star Google reviews consistently — increasing your visibility, building instant trust, and helping you rank higher than every local competitor." },
    { icon: "📊", title: "Monthly Results Reports", body: "Full transparency every month — how many leads were generated, what they cost, and what your ROI is. You always know exactly what your marketing investment is delivering." },
  ],
  resultsStat: "8x",
  resultsStatLabel: "Average Lead Increase in 90 Days",
  resultsBody: "Electricians using our lead generation systems average an 8x increase in inbound enquiries within 90 days. From residential jobs to commercial projects — quality leads that match your business, wherever you operate in Australia.",
  benefits: [
    "More inbound calls from people actively looking to book an electrician",
    "More booked jobs — residential, commercial, renovations, and fit-outs",
    "Consistent lead flow that ends the feast-or-famine cycle for good",
    "A stronger online presence that builds trust before a word is spoken",
    "Rank above every competitor electrician in your service area",
    "Leads from across your city and surrounding suburbs, week after week",
  ],
  processSteps: [
    { n: "01", title: "Audit", desc: "We audit your current Google presence, local SEO, existing ads, and competitors — and identify every gap that's costing you electrician jobs in your area." },
    { n: "02", title: "Build & Launch", desc: "We build your complete lead generation system — landing pages, Google Ads, local SEO, and review generation — and launch within 14 days, targeting your exact service areas." },
    { n: "03", title: "Scale", desc: "Consistent enquiries start coming in daily. We track, test, and optimise every week — more calls, better job quality, and a pipeline that lets you plan ahead and grow." },
  ],
  h2Local: "Electrician Lead Generation Across All Of Australia",
  localBody: "We help electricians generate more jobs right across Australia. Whether you service Sydney, Melbourne, Brisbane, Perth, Adelaide, the Gold Coast, or any city or suburb in between — we build targeted lead generation systems that attract the right customers in the areas where you work.",
  suburbs: ["Sydney", "Melbourne", "Brisbane", "Perth", "Adelaide", "Gold Coast", "Canberra", "Newcastle", "Wollongong", "Geelong", "Hobart", "Darwin", "Townsville", "Cairns", "Sunshine Coast", "Central Coast", "Parramatta", "Blacktown", "Penrith", "Liverpool"],
  ctaHeadline: "Your Competitors Are Winning\nJobs That Should Be Yours",
  ctaSub: "Book a free 30-minute strategy call. We'll show you exactly where you're losing electrical jobs online and give you a clear plan to start winning them back — free, no obligation.",
  canonicalPath: "/electrician-lead-generation-sydney",
}

export default function ElectricianLeadGenPage() {
  return <TradePage cfg={cfg} />
}
