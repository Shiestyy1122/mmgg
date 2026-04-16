import TradePage, { TradePageConfig } from "./TradePage"

const cfg: TradePageConfig = {
  trade: "Electrician",
  tradePlural: "Electricians",
  metaTitle: "Electrician Marketing Sydney | Get More Electrical Jobs Online | MGM",
  metaDesc: "We help Sydney electricians generate more calls, quote requests, and consistent residential and commercial work. Local SEO, Google Ads, lead generation. Free strategy call.",
  heroHeadline: "Electrician Marketing Sydney That Gets You More Jobs",
  heroSub: "We help Sydney electrical businesses stop relying on word of mouth and start generating consistent, high-value jobs — through marketing systems that deliver real results.",
  trustLine: "50+ Sydney tradies scaled · Free strategy call · Results in 30 days or we work for free",
  problemHeadline: "Why Sydney Electricians Are\nLeaving Money On The Table",
  problemIntro: "Sydney homeowners and businesses need electricians every single day. But if you're not showing up when they search, a competitor is taking every one of those calls. The electricians winning in this market aren't the best — they're the most visible.",
  problemCards: [
    { n: "01", t: "Invisible When It Counts", d: "When someone in Blacktown needs an electrician at 7pm, they search Google. If you're not in the top 3 results, that call never happens. It goes to whoever shows up." },
    { n: "02", t: "Relying On Referrals Alone", d: "Referrals are great but unpredictable. One slow month can spiral fast. You need a consistent, controlled source of leads that doesn't depend on other people recommending you." },
    { n: "03", t: "Low-Quality Leads & Jobs", d: "Without targeted marketing, you end up quoting jobs that aren't worth your time. The right marketing attracts the right clients — commercial, renovation, and high-value residential work." },
  ],
  whatWeDoHeadline: "Everything You Need To Keep\nYour Calendar Booked Out",
  whatWeDoSub: "We handle your complete marketing system so you can focus on the work. From ranking on Google to converting every enquiry into a booked job — we run it all.",
  services: [
    { icon: "📍", title: "Local SEO & Google Maps", body: "We dominate the Google Maps listings and organic results for electricians across every Sydney suburb you work in. First on Google means first choice for the customer." },
    { icon: "🌐", title: "High-Converting Website", body: "We build fast, trust-first websites that convert visitors into real calls. Mobile-optimised, professionally designed, and built to generate leads 24/7." },
    { icon: "🎯", title: "Google Ads for Electricians", body: "We run Google Ads that target people actively searching for an electrician right now — not passive browsers. Every dollar spent goes towards real, qualified leads." },
    { icon: "📈", title: "Lead Nurturing & Follow-Up", body: "We set up automated systems that follow up every enquiry until it converts. No more leads going cold while you're on a job site." },
    { icon: "⭐", title: "Google Review Generation", body: "More 5-star Google reviews = higher rankings and more trust. We build a system that consistently generates reviews without you having to ask manually." },
    { icon: "📊", title: "Clear Monthly Reports", body: "You see exactly what's working — calls generated, leads converted, money spent, ROI earned. Full transparency every month, no jargon." },
  ],
  resultsStat: "8x",
  resultsStatLabel: "Average Lead Increase in 90 Days",
  resultsBody: "Sydney electricians working with us average an 8x increase in inbound enquiries within 90 days. From commercial fit-outs to residential renovations — the right marketing attracts the right jobs.",
  benefits: [
    "More calls from homeowners and businesses ready to book now",
    "More quote requests for commercial, renovation, and high-value jobs",
    "Consistent electrical work — no more slow months or unreliable referrals",
    "A predictable pipeline that lets you plan, hire, and grow with confidence",
    "Outrank every competitor electrician across your Sydney service areas",
    "Your marketing runs 24/7 — generating leads while you're on the tools",
  ],
  processSteps: [
    { n: "01", title: "Audit", desc: "We analyse your current online presence, Google rankings, competitors, and ad performance to find the exact gaps that are costing you jobs every single week." },
    { n: "02", title: "Build & Launch", desc: "We build your conversion-focused website, launch targeted Google Ads, optimise your local SEO, and get your complete marketing system live within 14 days." },
    { n: "03", title: "Scale", desc: "Calls and quote requests start coming in consistently. We track, test, and optimise every week — more jobs, better margins, and a team that can actually grow." },
  ],
  h2Local: "Electrician Marketing Across Greater Sydney",
  localBody: "We work with electricians right across Sydney — from residential teams in the Northern Beaches and Eastern Suburbs, to commercial operators covering Parramatta, Blacktown, and the Hills District. We build location-specific marketing that gets you found in the exact suburbs where your best customers are searching.",
  suburbs: ["Sydney CBD", "Parramatta", "Blacktown", "Penrith", "Liverpool", "Campbelltown", "Hornsby", "Chatswood", "Manly", "Bondi", "Sutherland", "Bankstown", "Fairfield", "Auburn", "Ryde", "Hills District", "Northern Beaches", "Inner West", "Eastern Suburbs", "South Sydney"],
  ctaHeadline: "Your Competitors Are Getting\nJobs That Should Be Yours",
  ctaSub: "Book a free 30-minute strategy call. We'll audit your online presence, show you where you're losing jobs, and give you a clear plan to start winning them back.",
  canonicalPath: "/electrician-website-design-sydney",
}

export default function ElectricianPage() {
  return <TradePage cfg={cfg} />
}
