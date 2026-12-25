export const insightGuides = [
  {
    slug: 'amazon-seller-growth-guide',
    title: 'Amazon Seller Growth Guide',
    category: 'Marketplace operations',
    description: 'How to diagnose listing, fulfilment and advertising performance on Amazon.in, with a worked margin example.',
    image: 'guide-amazon-1200.webp',
    imageSmall: 'guide-amazon-640.webp',
    imageAlt: 'Ecommerce sellers preparing products and parcels for dispatch',
    sections: [
      {
        title: 'Audit the offer before buying traffic',
        body: 'Search the catalogue for the exact product first. Amazon distinguishes matching an existing detail page from creating a new one. Confirm the brand, model, size and identifiers before matching. A different size or pack count can change what the customer receives. For a new listing, prepare the title, images, attributes and bullet points against the category guidance [1].\n\nFor a diagnostic example, imagine a seller of two-pack storage containers. If the title says two-pack but the main image appears to show one container, shoppers may hesitate or return the order. Check the live mobile page, variation labels and packaging together. Record the change date so later performance comparisons have context.',
      },
      {
        title: 'Calculate contribution per order',
        body: 'Amazon India lists referral, closing, shipping or weight-handling, and other applicable fees. Charges depend on category, price and fulfilment choice [2]. Use the current fee calculator for the actual SKU and account. Include product cost, packaging, expected returns and advertising in your own contribution model. Handle taxes consistently across revenue and costs.\n\nIllustrative example only. Suppose net sales are ₹800, product cost ₹320, marketplace and fulfilment charges ₹170, packaging ₹30 and expected return cost ₹40. Contribution before advertising is ₹240. If advertising costs ₹120 per order, the remaining contribution is ₹120 before fixed overhead. A fee or return-rate change can materially alter the result.',
      },
      {
        title: 'Separate discovery from conversion',
        body: 'Review impressions, clicks, detail-page visits and orders over comparable periods. Low impressions can indicate limited demand, eligibility or targeting issues. Strong clicks with weak orders warrant a closer look at price, delivery promise, availability and listing clarity. Compare the same SKU and similar weekdays before attributing a change to a single edit.\n\nFor Sponsored Products, Amazon defines ACOS as ad spend divided by attributed ad sales and ROAS as attributed ad sales divided by spend [3]. Neither captures product margin. In the example above, ₹120 spend on ₹800 attributed sales gives 15% ACOS and about 6.7 ROAS. Check attribution windows and organic sales alongside those figures.',
      },
      {
        title: 'Manage stock and returns together',
        body: 'Set a replenishment point using expected daily demand, supplier lead time and a buffer for variability. For example, 12 units a day over ten days plus a 30-unit buffer suggests a 150-unit reorder point. Recalculate when promotions or lead times change. Compare fulfilment options using their actual fees and operational requirements [2].\n\nGroup returns by reason and SKU. Repeated size complaints suggest checking measurements and variation labels. Damage complaints suggest reviewing packaging and handling. Track whether corrective actions reduce the relevant return reason over subsequent orders.',
      },
      {
        title: 'A weekly operating review',
        body: 'Review the highest-revenue and highest-return SKUs first. Assign an owner to each listing issue, stock risk and margin decline. Keep a change log with the date, hypothesis and outcome. If an ad campaign produces sales but contribution is negative, investigate targeting and economics before raising the budget. Use Brand Registry tools where eligible for brand protection and enhanced content [4].',
      },
    ],
    sources: [
      { label: '[1] Amazon India — listing products', url: 'https://sell.amazon.in/sell-online/list-your-products' },
      { label: '[2] Amazon India — fees and pricing', url: 'https://sell.amazon.in/fees-and-pricing' },
      { label: '[3] Amazon Ads — ACOS and ROAS', url: 'https://advertising.amazon.com/library/guides/acos-advertising-cost-of-sales' },
      { label: '[4] Amazon India — Brand Registry', url: 'https://sell.amazon.in/brand-registry' },
    ],
  },
  {
    slug: 'india-quick-commerce-report',
    title: 'India Quick Commerce Report',
    category: 'Market insights',
    description: 'What the 2026 research says about India’s quick-commerce market, and how brands can evaluate a local pilot.',
    image: 'guide-quick-commerce-1200.webp',
    imageSmall: 'guide-quick-commerce-640.webp',
    imageAlt: 'Ecommerce fulfilment warehouse with shelves of parcels',
    sections: [
      {
        title: 'How big is the quick commerce market in India?',
        body: 'Bain and Flipkart estimate India’s quick-commerce GMV at US$10–11 billion in calendar 2025 [1]. IBEF’s sectoral analysis explains the growth of quick-commerce platforms and local fulfilment [2]. For a separate fiscal-year estimate, Google and Redseer put the market at about US$13 billion in FY26 and project about US$90 billion by FY31 [3]. These figures use different periods and research methods, so they should not be treated as a single time series.\n\nGMV measures the value of goods sold through a channel. It does not measure platform profit or the revenue available to an individual seller. Forecasts describe possible outcomes and depend on assumptions about adoption, assortment and fulfilment economics.',
      },
      {
        title: 'What does quick commerce market size across apps include?',
        body: 'A market-wide estimate combines activity across the channels covered by the study. It cannot tell you how much any one app sells. Check whether the source measures order value, net revenue or another metric, and whether it covers grocery only or also non-grocery categories. Avoid adding platform figures to a market total that already includes them.\n\nFor a brand comparing Blinkit, Zepto or Swiggy Instamart, request current category availability, commercial terms and service areas from each operator. Compare the same period and product pack across channels. Public market estimates alone cannot establish a platform’s share or your expected sales.',
      },
      {
        title: 'The market in context',
        body: 'Bain and Flipkart estimate India’s quick-commerce gross merchandise value at $10–11 billion in 2025, representing 16–17% of e-retail GMV. Their report puts quick commerce at roughly $2.5 billion in 2023 and $4.8–5 billion in 2024 [1]. These are estimates of merchandise value, which differs from platform revenue or profit.\n\nThe report projects $65–70 billion by 2030. That figure is a forecast dependent on future adoption and execution. The authors also identify uncertainty around sustainable economics beyond leading metros and Tier 1 cities. A national forecast cannot establish demand for a particular brand in a particular postcode [1].',
      },
      {
        title: 'Understand the shopping mission',
        body: 'Quick commerce serves urgent and replenishment purchases through local fulfilment networks. Bain’s analysis describes shorter shopping sessions and a greater role for search-led purchases than traditional e-retail in the categories and cities studied [1]. A shopper seeking detergent immediately may prioritize availability and pack size over browsing a broad range.\n\nFor a brand, audit the search terms customers might use, the first image, pack size and price per unit. Check whether the listing makes the variant obvious. Compare availability across several service areas and times of day. Treat these observations as a directional audit, since assortments can vary by location.',
      },
      {
        title: 'Select a pilot assortment',
        body: 'Start with a small set of products whose demand, shelf life and packaging fit local replenishment. A compact repeat-purchase item may be easier to test than a bulky slow-moving product. Evaluate minimum order quantities, expiry requirements, damage risk and platform onboarding terms directly with the operator.\n\nCreate a SKU-level sheet containing landed cost, selling price, pack dimensions, shelf life and expected replenishment time. Mark which items are substitutes. If one is unavailable, the next available pack may help retain demand, but only if the customer understands the difference.',
      },
      {
        title: 'Model economics by location',
        body: 'Estimate contribution as net proceeds less product cost, platform charges, inbound logistics, promotions, wastage and returns. Confirm which party bears each cost in the commercial agreement. Avoid assuming a single national fee or treating gross sales as profit.\n\nIllustrative example only. If a unit yields ₹150 after discounts, costs ₹80 to make and incurs ₹35 in channel and fulfilment charges, the remaining ₹35 must cover wastage, returns and overhead. If local wastage averages ₹12 per unit, contribution falls to ₹23 before overhead. Compare that with alternative channels and the cash tied up in stock.',
      },
      {
        title: 'Measure availability and repeat demand',
        body: 'Track in-stock rate, units sold per active location, replenishment lead time and expiry losses. Separate days with stock from days without it when estimating demand. Review promotions separately because discount-driven orders can overstate normal demand.\n\nAt the end of a pilot, compare locations with similar coverage and note service-area changes. Expand when contribution and availability remain acceptable across multiple replenishment cycles. If demand is weak, test a different pack or location before adding more inventory. IBEF’s sector overview provides additional context on the role of dark stores [2].',
      },
    ],
    sources: [
      { label: '[1] Bain and Flipkart — How India Shops Online 2026, figures 19–26', url: 'https://storage.googleapis.com/flipkart-stories-media/How_India_Shops_Online_2026_060094273e/How_India_Shops_Online_2026_060094273e.pdf' },
      { label: '[2] IBEF — Evolution of Quick Commerce in India', url: 'https://www.ibef.org/research/case-study/the-evolution-of-quick-commerce-in-india-a-sectoral-analysis' },
      { label: '[3] Redseer and Google — Think Quick Commerce', url: 'https://redseer.com/reports/think-quick-commerce-unlocking-the-90bn-opportunity/' },
    ],
  },
  {
    slug: 'd2c-marketplace-launch-checklist',
    title: 'D2C Marketplace Launch Checklist',
    category: 'Launch planning',
    description: 'A practical launch plan for D2C brands covering channel selection, catalogue readiness, operations and the first 30 days.',
    image: 'guide-d2c-1200.webp',
    imageSmall: 'guide-d2c-640.webp',
    imageAlt: 'Two ecommerce team members packing an order at a worktable',
    sections: [
      {
        title: '1. Choose the channel and define success',
        body: 'List the customer you want to reach, the products they buy and the channels they already use. Compare marketplace category fit, selling fees, delivery expectations and the work required to operate the account. A D2C store gives you a different customer experience and acquisition model, so evaluate each channel on its own economics.\n\nWrite a launch hypothesis such as: a small range of repeat-purchase products can generate positive contribution after fulfilment and promotions. Set a budget, a responsible owner and a review date. Select a manageable initial assortment that your team can keep in stock.',
      },
      {
        title: '2. Build a reliable product catalogue',
        body: 'Create a master sheet with SKU, brand, product name, variant, dimensions, weight, price, stock and image links. Keep identifiers accurate. Google’s product guidance explains that assigned identifiers such as GTIN and manufacturer part number help identify products [1]. Do not invent identifiers for products without them. Check the requirements of each marketplace before submitting.\n\nReview the customer-facing page on a phone. Confirm that the image, title and selected variant describe the same item. Include dimensions and what is in the box. Ask a colleague to place a test order or walk through checkout and note any ambiguity.',
      },
      {
        title: '3. Prepare fulfilment and support',
        body: 'Assign owners for inventory updates, order processing, customer questions and returns. Agree on dispatch cutoffs and verify that packaging protects the product. Test the path from order confirmation through tracking and return handling. Shopify’s launch checklist also covers shipping, payment and store testing [2].\n\nMaintain a stock buffer based on demand and replenishment lead time. Document what happens when an item sells out, a shipment is delayed or a customer receives the wrong variant. Confirm applicable platform and product requirements directly before launch.',
      },
      {
        title: '4. Check unit economics before launch',
        body: 'For each SKU, subtract product cost, channel fees, shipping, packaging, expected returns and acquisition costs from net sales. Amazon India’s fee guidance illustrates why category, price and fulfilment choice matter [3]. Use the actual terms of the channel you select. Include fixed costs separately when assessing overall profitability.\n\nIllustrative example only. On ₹1,000 net sales, ₹420 product cost, ₹180 fees and shipping, ₹40 packaging and ₹60 expected returns leave ₹300 before marketing. Spending ₹200 to acquire the order leaves ₹100 before overhead. Test how the result changes if returns or acquisition costs rise.',
      },
      {
        title: '5. Review the first 30 days',
        body: 'In the first week, check that listings are live, orders are fulfilled and stock is accurate. In weeks two and three, compare visits, conversion, returns and contribution by SKU. Keep a record of changes to price, images and promotions so you can interpret movements in performance.\n\nAt the 30-day review, decide which products to replenish, improve or pause. Look for repeated customer questions and return reasons. Expand only when the team can maintain availability and service levels at the expected margin. The timing is a suggested operating cadence, not a guarantee of results.',
      },
    ],
    sources: [
      { label: '[1] Google Merchant Center — unique product identifiers', url: 'https://support.google.com/merchants/answer/160161?hl=en' },
      { label: '[2] Shopify — ecommerce launch checklist', url: 'https://www.shopify.com/blog/shopify-store-launch-checklist' },
      { label: '[3] Amazon India — fees and pricing', url: 'https://sell.amazon.in/fees-and-pricing' },
    ],
  },
] as const;
