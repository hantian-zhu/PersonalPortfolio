export const canvas = [
  ['Problem', 'Affordable essentials and niche items can be hard to find in one place. Cross-border purchases also leave buyers uncertain about quality and seller reliability.', 'Amazon, eBay, AliExpress and discount shops each address part of this demand.'],
  ['Solution', 'Combine low-price listings, search and discovery, promotional offers and post-purchase support in one marketplace.', 'Promotions can generate trial before service quality earns trust.'],
  ['Value proposition', 'Give shoppers a convenient way to discover inexpensive products across a broad catalogue.', 'Variety is valuable when buyers can identify relevant, reliable listings.'],
  ['Customer segments', 'Value-conscious shoppers on the demand side. Merchants, manufacturers and brands seeking global demand on the supply side.', 'Buyers can compare marketplaces and merchants can list on several at once.'],
  ['Channels', 'App and website, paid digital advertising, and affiliates and influencers.', 'Heavier reliance on paid reach increases exposure to rising acquisition costs.'],
  ['Key metrics', 'Track acquisition to repeat purchase, and monitor refunds and complaints as indicators of transaction quality.', 'An increase in installs can coexist with weak conversion or retention.'],
  ['Revenue logic', 'Facilitate transactions between buyers and sellers through marketplace infrastructure.', 'The report evaluates the intermediation model without estimating fees or margins.'],
  ['Cost structure', 'Advertising and incentives, technology and operations, returns and disputes, and compliance and oversight.', 'More transactions also create more service and enforcement work.'],
  ['Conditional advantage', 'The combination of scale, assortment, price positioning and marketing reach is difficult to reproduce quickly.', 'The advantage depends on converting reach into repeat use and trusted transactions.'],
] as const

export const marketplace = [
  { title: 'Buyers', headline: 'Affordability and discovery', description: 'Low prices attract trial. Search and recommendations help shoppers find relevant items within a very broad catalogue.', effect: 'Buyer traffic makes participation more attractive to merchants.' },
  { title: 'Marketplace', headline: 'Matching and transaction support', description: 'Search, recommendations, checkout support and dispute processes reduce the effort involved in transacting across a large catalogue.', effect: 'Better matching makes low-volume listings easier to discover. Weak matching can make the catalogue feel noisy.' },
  { title: 'Merchants', headline: 'Access to aggregated demand', description: 'Merchants and manufacturers can reach many shoppers without building the same independent distribution and acquisition channels.', effect: 'A broader set of merchants expands the assortment available to buyers.' },
] as const

export const scenarios = [
  { title: 'Scale through discounts', note: 'Subsidise first purchases and concentrate on price-sensitive shoppers.', mechanism: 'Discounts can help the marketplace reach critical mass. Better demand visibility gives merchants a reason to list.', tradeoff: 'Acquisition costs can keep rising if trial fails to become repeat use.', evidence: 'Compare acquisition cost and repeat purchase by promotion cohort.' },
  { title: 'Expand the long tail', note: 'Add niche products and improve search and recommendations.', mechanism: 'A large buyer base can make many low-volume items viable. Discovery converts assortment into customer value.', tradeoff: 'More listings can increase search effort and exposure to low-quality products.', evidence: 'Track search-to-purchase behaviour alongside refunds and complaints by category.' },
  { title: 'Strengthen governance', note: 'Increase screening and monitoring. Keep clear reporting, removals, returns and refunds.', mechanism: 'Preventive controls reduce exposure to weak listings. Remediation contains damage when bad transactions occur.', tradeoff: 'Enforcement and service recovery add costs. Removing unsafe listings can also reduce apparent breadth.', evidence: 'Track complaints, repeat violations and resolution times together with repeat purchase.' },
] as const

export const sources = [
  ['PDD Holdings · 2024 Form 20-F', 'https://www.sec.gov/Archives/edgar/data/1737806/000141057825000951/pdd-20241231x20f.htm'],
  ['OECD · An Introduction to Online Platforms', 'https://www.oecd.org/en/publications/an-introduction-to-online-platforms-and-their-role-in-the-digital-transformation_53e5f593-en.html'],
  ['Harvard Business Review · Strategies for Two-Sided Markets', 'https://hbr.org/2006/10/strategies-for-two-sided-markets'],
  ['MIT Sloan Management Review · Anatomy of the Long Tail', 'https://shop.sloanreview.mit.edu/from-niches-to-riches-anatomy-of-the-long-tail'],
] as const
