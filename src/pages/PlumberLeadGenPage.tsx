import TradePage, { TradePageConfig } from "./TradePage"

const cfg: TradePageConfig = {
  trade: "Plumber",
  tradePlural: "Plumbers",
  metaTitle: "Plumber Lead Generation Australia | Momentum Group Marketing",
  metaDesc: "We help Australian plumbers generate more calls, quote requests, and consistent work through high-converting lead generation systems. Free strategy call today.",
  heroHeadline: "Plumber Lead Generation Australia That Gets You More Jobs",
  heroSub: "We help plumbing businesses across Australia generate more calls, more quotes, and more booked jobs — consistently, without relying on word of mouth.",
  trustLine: "Serving plumbers across Sydney, Melbourne, Brisbane, Perth, Adelaide, and all of Australia",
  problemHeadline: "Most Australian Plumbers Rely On\nWord Of Mouth — And It's Costing Them",
  problemIntro: "Word of mouth is unpredictable. One slow month without referrals and the phone goes quiet. Without a strong online presence, you're losing jobs every single day to competitors who show up on Google when your potential customers search.",
  problemCards: [
    { n: "01", t: "No Google Presence", d: "When someone searches 'plumber near me' in your area, you're not there. That call goes to a competitor every single time — and they don't even know you exist." },
    { n: "02", t: "Unreliable Lead Flow", d: "Referrals come and go. Without a system generating consistent inbound leads, your workload swings between flat-out and completely dry. You can't grow a business that way." },
    { n: "03", t: "No Conversion System", d: "Even if people find you online, there's nothing turning visitors into calls. No clear offer, no trust signals, no urgency. Traffic without conversion is wasted opportunity." },
  ],
  whatWeDoHeadline: "Lead Generation Systems That\nFill Your Calendar With Plumbing Jobs",
  whatWeDoSub: "We build and manage the complete lead generation system for your plumbing business — so you stop chasing work and start choosing the jobs you want, anywhere in Australia.",
  services: [
    { icon: "📍", title: "Local SEO & Google Maps", body: "We get your plumbing business ranking on Google and Google Maps for high-intent searches in your service area — whether you're in Sydney, Melbourne, Brisbane, Perth, or anywhere in between." },
    { icon: "🎯", title: "Google Ads for Plumbers", body: "We run targeted Google Ads campaigns that put your business in front of people actively searching for a plumber right now. Every ad dollar goes towards qualified plumbing leads." },
    { icon: "🌐", title: "High-Converting Landing Pages", body: "We build fast, mobile-first landing pages engineered to convert traffic into calls and quote requests. Professional design, clear CTAs, and built for maximum enquiries." },
    { icon: "📈", title: "Lead Nurturing & Follow-Up", body: "We set up automated systems that follow up every enquiry until it books. No lead goes cold while you're on a job site — every prospect gets nurtured through to conversion." },
    { icon: "⭐", title: "Google Review Generation", body: "More 5-star reviews means higher Google rankings and more trust. We help you generate reviews consistently — so every new customer sees a business worth calling." },
    { icon: "📊", title: "Transparent Reporting", body: "You see exactly how many leads we're generating, where they're coming from, and what your ROI is — every single month. No confusion, no jargon, just results." },
  ],
  resultsStat: "6x",
  resultsStatLabel: "Average Lead Increase in 90 Days",
  resultsBody: "Plumbers working with us average a 6x increase in weekly leads within the first 90 days. From emergency callouts to renovation work — the right system brings the right calls, wherever you're based in Australia.",
  benefits: [
    "More calls from homeowners and property managers ready to book",
    "More quote requests for high-value jobs — hot water, gas fitting, renovations",
    "Consistent work pipeline — no more slow weeks or relying on referrals",
    "Rank above every competitor plumber in your service area",
    "Leads from across your city and surrounding suburbs, week after week",
    "Your lead generation runs 24/7 — even when you're on the tools",
  ],
  processSteps: [
    { n: "01", title: "Audit", desc: "We review your current Google presence, local rankings, competitors, and any existing ads — and show you exactly where you're losing plumbing jobs right now." },
    { n: "02", title: "Build & Launch", desc: "We build your lead generation system — landing pages, Google Ads, local SEO, and review strategy — and launch within 14 days. Targeted at the areas you work in." },
    { n: "03", title: "Scale", desc: "Consistent calls and quote requests start flowing in. We optimise weekly based on real data — more leads, better quality jobs, and a calendar that stays full." },
  ],
  h2Local: "Plumber Lead Generation Across All Of Australia",
  localBody: "We help plumbers generate more local jobs right across Australia. Whether you're based in Sydney, Melbourne, Brisbane, Perth, Adelaide, the Gold Coast, or anywhere else — we build location-specific lead generation systems that attract customers in the exact areas you service.",
  suburbs: ["Sydney", "Melbourne", "Brisbane", "Perth", "Adelaide", "Gold Coast", "Canberra", "Newcastle", "Wollongong", "Geelong", "Hobart", "Darwin", "Townsville", "Cairns", "Sunshine Coast", "Central Coast", "Parramatta", "Blacktown", "Penrith", "Liverpool"],
  ctaHeadline: "Stop Losing Plumbing Jobs\\nTo Your Competitors",
  ctaSub: "Book a free 30-minute strategy call. We'll audit your current online presence, identify exactly where you're losing leads, and show you how to fix it — no fluff, no hard sell.",
  canonicalPath: "/plumber-lead-generation-sydney",
}

export default function PlumberLeadGenPage() {
  return <TradePage cfg={cfg} />
}
