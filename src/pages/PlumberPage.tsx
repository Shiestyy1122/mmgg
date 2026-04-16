import TradePage, { TradePageConfig } from "./TradePage"

const cfg: TradePageConfig = {
  trade: "Plumber",
  tradePlural: "Plumbers",
  metaTitle: "Plumber Marketing Sydney | More Calls, More Jobs, Less Chasing | MGM",
  metaDesc: "We help Sydney plumbers get more calls, more quote requests, and consistent work through high-converting websites, local SEO, and Google Ads. Book a free strategy call.",
  heroHeadline: "Plumber Marketing Sydney That Gets You More Jobs",
  heroSub: "We help Sydney plumbing businesses stop chasing work and start getting consistent, high-quality jobs — through marketing that actually converts.",
  trustLine: "50+ Sydney tradies scaled · Free strategy call · Results in 30 days or we work for free",
  problemHeadline: "Why Sydney Plumbers Stay Stuck\nChasing Work Every Week",
  problemIntro: "Most Sydney plumbers are excellent at their trade but invisible online. Competitors with inferior skills are winning every job — not because they're better, but because their marketing is. Every day you're not showing up on Google, you're losing calls to someone who is.",
  problemCards: [
    { n: "01", t: "No Google Presence", d: "When someone in Parramatta searches 'plumber near me' at 9pm, you're not showing up. That call goes to your competitor — every single time." },
    { n: "02", t: "No System, Just Luck", d: "Relying on referrals and word of mouth means feast or famine. You can't scale a plumbing business on luck. You need a predictable lead system." },
    { n: "03", t: "Website That Does Nothing", d: "Your website might exist, but if it's not converting visitors into calls, it's a liability — not an asset. Traffic without conversion is wasted money." },
  ],
  whatWeDoHeadline: "Marketing That Fills Your\nCalendar With Real Jobs",
  whatWeDoSub: "We build and run the complete marketing system for your plumbing business — from getting you found on Google to converting every visitor into a booked job.",
  services: [
    { icon: "📍", title: "Local SEO & Google Maps", body: "We get your plumbing business ranking at the top of Google and Google Maps for every suburb you service. When someone needs a plumber, they find you first." },
    { icon: "🌐", title: "High-Converting Website", body: "We build fast, professional websites engineered to turn traffic into calls. Clear CTAs, trust signals, mobile-first — built to book jobs around the clock." },
    { icon: "🎯", title: "Google Ads Management", body: "We run targeted Google Ads campaigns that put your business in front of people actively searching for a plumber right now — not just browsers." },
    { icon: "📈", title: "Lead Generation Systems", body: "We set up automated follow-up sequences so no lead goes cold. Every enquiry gets nurtured until they book — without you lifting a finger." },
    { icon: "⭐", title: "Reputation & Reviews", body: "We help you build a wall of 5-star Google reviews that build trust, boost your rankings, and make choosing you the obvious decision." },
    { icon: "📊", title: "Monthly Reporting", body: "You know exactly where every lead came from, what's working, and what your ROI is. No guessing, no wasted spend — complete transparency every month." },
  ],
  resultsStat: "6x",
  resultsStatLabel: "Average Lead Increase in 90 Days",
  resultsBody: "Sydney plumbers working with us average a 6x increase in weekly leads within the first 90 days. Most are booked out weeks ahead within 3 months. The ones who aren't are in markets we don't serve.",
  benefits: [
    "Consistent calls from homeowners ready to book right now",
    "More quote requests for high-value jobs — hot water, renovations, new builds",
    "Predictable work pipeline — no more slow weeks or desperate discounting",
    "Stop depending on referrals and word of mouth to survive",
    "Rank above every competitor plumber in your Sydney service areas",
    "24/7 lead generation — your marketing works while you sleep",
  ],
  processSteps: [
    { n: "01", title: "Audit", desc: "We audit your entire online presence — website, Google profile, reviews, ads, competitors — and identify exactly where you're losing jobs right now." },
    { n: "02", title: "Build & Launch", desc: "We build your high-converting website, set up your Google Ads, optimise your local SEO, and launch your complete marketing system within 14 days." },
    { n: "03", title: "Scale", desc: "Leads start flowing. We optimise every week based on real data — more calls, more quote requests, and a calendar that stays full without you lifting a finger." },
  ],
  h2Local: "Plumber Marketing Across All Of Sydney",
  localBody: "We help plumbers get more jobs right across Greater Sydney. Whether you're servicing the Inner West, Hills District, Northern Beaches, or out west in Parramatta, Penrith, and Blacktown — we build marketing systems that dominate your specific service areas and attract the customers closest to you.",
  suburbs: ["Sydney CBD", "Parramatta", "Blacktown", "Penrith", "Liverpool", "Campbelltown", "Hornsby", "Chatswood", "Manly", "Bondi", "Sutherland", "Bankstown", "Fairfield", "Auburn", "Ryde", "Hills District", "Northern Beaches", "Inner West", "Eastern Suburbs", "South Sydney"],
  ctaHeadline: "Stop Losing Jobs To Competitors\\nBook Your Free Call Today",
  ctaSub: "In 30 minutes, we'll audit your current online presence, show you exactly where you're losing jobs, and give you a clear plan to fix it. No fluff. No hard sell.",
  canonicalPath: "/plumber-website-design-sydney",
}

export default function PlumberPage() {
  return <TradePage cfg={cfg} />
}
