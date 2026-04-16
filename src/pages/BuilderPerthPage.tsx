import TradePage, { TradePageConfig } from "./TradePage"

const cfg: TradePageConfig = {
  trade: "Builder",
  tradePlural: "Builders",
  metaTitle: "Builder Leads Perth | Momentum Group Marketing",
  metaDesc: "We help Perth builders generate high-quality renovation and construction leads through targeted lead generation systems. Free strategy call for Perth builders.",
  heroHeadline: "Builder Leads Perth — Win More Projects In WA's Hottest Market",
  heroSub: "We help Perth builders attract serious renovation and construction clients — so you fill your project pipeline with premium work and stop competing on price with every other builder in the city.",
  trustLine: "Serving builders across Perth, the Northern Suburbs, Southern Suburbs, the Hills, and Greater WA",
  problemHeadline: "Perth Builders Are Missing Premium\nProjects In WA's Booming Property Market",
  problemIntro: "Perth's property market is one of the strongest in Australia right now. Homeowners across the city are planning extensions, knockdown-rebuilds, and luxury renovations — and the builders winning those projects are the ones with the strongest online presence. If you're not visible when Perth homeowners research builders, your competitors are taking those jobs.",
  problemCards: [
    { n: "01", t: "Invisible To Perth's Best Clients", d: "Perth homeowners with serious renovation budgets research multiple builders online before contacting anyone. A weak online presence means you're cut from the shortlist before they even see your work." },
    { n: "02", t: "Competing On Price, Not Value", d: "Without targeted lead generation, Perth builders attract price-sensitive clients who shop on cost. The right system puts you in front of homeowners who value quality — and have the budget to pay for it." },
    { n: "03", t: "Unpredictable Perth Project Pipeline", d: "Referrals run out between projects. Perth's property boom won't last forever — builders who build a strong lead generation system now will keep winning projects long after the market cools." },
  ],
  whatWeDoHeadline: "Builder Lead Generation Perth —\nCapture WA's Property Boom While It Lasts",
  whatWeDoSub: "We build and manage the complete lead generation system for Perth builders — helping you attract premium renovation and construction clients while Perth's property market is at its strongest.",
  services: [
    { icon: "📍", title: "Perth Local SEO & Maps", body: "We rank your building business on Google for Perth renovation and construction searches — targeting premium suburbs across the Northern Suburbs, Southern Suburbs, the Coast, and the Hills." },
    { icon: "🎯", title: "Google Ads for Perth Builders", body: "Targeted Google Ads that reach Perth homeowners actively planning a renovation, extension, or knockdown-rebuild — at the moment they're ready to enquire and looking for the right builder." },
    { icon: "🌐", title: "High-Converting Perth Project Pages", body: "Professional landing pages that showcase your Perth projects, build credibility, and convert serious visitors into project enquiries — designed to attract clients with real Perth renovation budgets." },
    { icon: "📈", title: "Lead Qualification & Follow-Up", body: "Automated systems that qualify every Perth enquiry and follow up until it converts — so you only quote clients worth your time and stop wasting hours on tyre-kickers." },
    { icon: "⭐", title: "Perth Portfolio & Trust Building", body: "We showcase your best Perth projects and generate powerful testimonials — building the online reputation that makes premium Perth clients choose you over every other builder in the area." },
    { icon: "📊", title: "Monthly Perth ROI Reports", body: "Full transparency every month on which channels are generating Perth project enquiries, what each lead costs, and your return on investment. You always know what your marketing is delivering." },
  ],
  resultsStat: "5x",
  resultsStatLabel: "Average Project Enquiry Increase in 90 Days",
  resultsBody: "Perth builders using our lead generation systems average a 5x increase in quality project enquiries within 90 days. From Cottesloe extensions to Ellenbrook knockdown-rebuilds — the right targeting delivers Perth's best renovation clients.",
  benefits: [
    "More enquiries from Perth homeowners with real renovation and build budgets",
    "More quote requests for extensions, knockdown-rebuilds, and luxury renovations",
    "Consistent Perth project pipeline — keep your crew busy all year round",
    "Attract premium Perth clients who compete on value, not just price",
    "Rank above every competitor builder across your Perth service areas",
    "Lead generation covering the Northern Suburbs, Southern Suburbs, Hills, and Coast",
  ],
  processSteps: [
    { n: "01", title: "Audit", desc: "We audit your Perth digital presence, competitor rankings, and current ads — and identify exactly what's stopping premium Perth renovation clients from finding and choosing you." },
    { n: "02", title: "Build & Launch", desc: "We launch your complete Perth lead generation system — landing pages, Google Ads, local SEO — within 14 days, targeting the Perth suburbs where your ideal clients live and invest." },
    { n: "03", title: "Scale", desc: "Quality Perth project enquiries start arriving consistently. We refine targeting for higher-value projects, helping you build a premium Perth client pipeline that keeps your business growing." },
  ],
  h2Local: "Builder Lead Generation Across Greater Perth",
  localBody: "We work with Perth builders targeting renovations and construction projects right across Greater Perth — from luxury extensions and knockdown-rebuilds in Cottesloe, Claremont, and City Beach, to large-scale builds across the Northern Suburbs, Southern Suburbs, the Hills, and Mandurah. We build suburb-specific lead generation systems that attract Perth homeowners with the budgets your business deserves.",
  suburbs: ["Cottesloe", "Claremont", "City Beach", "Nedlands", "Subiaco", "Fremantle", "Joondalup", "Wanneroo", "Ellenbrook", "Midland", "Rockingham", "Mandurah", "Canning Vale", "Applecross", "Mount Pleasant", "Booragoon", "Karrinyup", "Scarborough", "Baldivis", "Roleystone"],
  ctaHeadline: "Perth's Best Renovation Projects Are\\nGoing To Better-Marketed Builders",
  ctaSub: "Book a free 30-minute strategy call. We'll review your Perth marketing, show you the projects you're missing right now, and give you a clear plan to start winning them — free, no obligation.",
  canonicalPath: "/builder-lead-generation-perth",
}

export default function BuilderPerthPage() {
  return <TradePage cfg={cfg} />
}
