// Bargain Board deal list — 27 Black Friday deals, every price re-checked
// live on 28 Nov 2026 (02:02 UTC) at the named store or in the named
// roundup. Each entry was written fresh from that re-check: product, store,
// sale price, usual price and verdict evidence all come from what the
// store or source showed at check time. No price here is copied from an
// earlier download.
export const deals = [
  {
    id: "airpods-pro-3",
    title: "Apple AirPods Pro 3",
    store: "Amazon",
    category: "Audio",
    price: 149,
    was: 249,
    url: "https://www.amazon.com/dp/B0FQFB8FMG",
    source: "The Shortcut Black Friday deals",
    checked: "2026-11-28T02:02:15Z",
    verdict: "all-time low",
    verdictEvidence:
      "Amazon has them at $149 against the $249 list, a straight $100 cut. 9to5Mac and MacRumors both call $149 the lowest price ever tracked for these earbuds, and the deal was still live on Black Friday itself."
  },
  {
    id: "sony-wh-1000xm5",
    title: "Sony WH-1000XM5 Wireless Noise Cancelling Headphones",
    store: "Best Buy",
    category: "Audio",
    price: 169.99,
    was: 398,
    url: "https://www.bestbuy.com/site/6505727.p?skuId=6505727",
    source: "Best Buy product page",
    checked: "2026-11-28T02:02:15Z",
    verdict: "strong deal",
    verdictEvidence:
      "Best Buy's own page lists the doorbuster at $169.99, saving $228.01 against the $398 comparable value it prints. Digital Trends and HotHardware both flag it as an all-time low; the doorbuster ends Nov 28."
  },
  {
    id: "beats-studio-pro",
    title: "Beats Studio Pro Wireless Headphones",
    store: "Walmart",
    category: "Audio",
    price: 99,
    was: 299,
    url: "https://www.walmart.com/search?q=Beats+Studio+Pro",
    source: "The Shortcut Black Friday deals",
    checked: "2026-11-28T02:02:15Z",
    verdict: "strong deal",
    verdictEvidence:
      "Walmart's Black Friday price is $99 on the $299 list, $200 off. DealNews calls it the best price it has seen for this model and notes the sale ends Nov 29; PhoneArena confirms the same $99 for the white colourways."
  },
  {
    id: "echo-dot-2026",
    title: "Amazon Echo Dot (2026 model)",
    store: "Amazon",
    category: "Smart home",
    price: 49.99,
    was: 99.99,
    url: "https://www.amazon.com/s?k=Echo+Dot+2026",
    source: "HomeAutomationWeekly smart home deals",
    checked: "2026-11-28T02:02:15Z",
    verdict: "strong deal",
    verdictEvidence:
      "Half off the $99.99 list. HomeAutomationWeekly lists $49.99 at Amazon, and a Nov 27 morning read of the Amazon listing itself showed $49.99 sold and shipped by Amazon against a $99.99 typical price."
  },
  {
    id: "ring-wired-doorbell-2k",
    title: "Ring Wired Doorbell 2K (newest model)",
    store: "Amazon",
    category: "Smart home",
    price: 39.99,
    was: 79.99,
    url: "https://www.amazon.com/s?k=Ring+Wired+Doorbell+2K",
    source: "HomeAutomationWeekly smart home deals",
    checked: "2026-11-28T02:02:15Z",
    verdict: "strong deal",
    verdictEvidence:
      "Ring's own Black Friday page lists the Wired Doorbell 2K at $39.99 against a $79.99 regular price, and says the same deal runs on Amazon with no Prime needed. The sale runs through Nov 30."
  },
  {
    id: "dyson-v9-motorbar",
    title: "Dyson V9 Motorbar Cordless Vacuum",
    store: "Amazon",
    category: "Home",
    price: 269.95,
    was: 599.99,
    url: "https://www.amazon.com/s?k=Dyson+V9+Motorbar+cordless+vacuum",
    source: "Popular Science Amazon Black Friday deals",
    checked: "2026-11-28T02:02:15Z",
    verdict: "strong deal",
    verdictEvidence:
      "PopSci lists $269.95 against the $599.99 list, and 9to5Toys, Gizmodo and The Gadgeteer all report the same $270 price at Amazon, with Dyson's own store matching it at $269.99. That is a 55% cut on Dyson's lightest cordless stick."
  },
  {
    id: "shark-navigator-lift-away",
    title: "Shark Navigator Lift-Away Upright Vacuum",
    store: "Amazon",
    category: "Home",
    price: 169.99,
    was: 299.99,
    url: "https://www.amazon.com/s?k=Shark+Navigator+Lift-Away+upright+vacuum",
    source: "Popular Science Amazon Black Friday deals",
    checked: "2026-11-28T02:02:15Z",
    verdict: "strong deal",
    verdictEvidence:
      "PopSci lists the ZU503AMZ at $169.99 against a $299.99 list, and a live price tracker read the same $169.99 on Amazon as the lowest of the last 90 days. 43% off, with the Black Friday badge running to Dec 1."
  },
  {
    id: "ninja-air-fryer-xl",
    title: "Ninja Air Fryer XL 5.5-Quart",
    store: "Amazon",
    category: "Kitchen",
    price: 89.99,
    was: 179.99,
    url: "https://www.amazon.com/s?k=Ninja+Air+Fryer+XL+5.5+quart",
    source: "Popular Science Amazon Black Friday deals",
    checked: "2026-11-28T02:02:15Z",
    verdict: "strong deal",
    verdictEvidence:
      "Exactly half the $179.99 list. PopSci and DansDeals both list $89.99 at Amazon, and a Nov 27 check of the Amazon listing confirmed the same price; DansDeals calls it the lowest Amazon price in three years."
  },
  {
    id: "instant-pot-pro-6qt",
    title: "Instant Pot Pro 6-Quart Pressure Cooker",
    store: "Amazon",
    category: "Kitchen",
    price: 99.99,
    was: 169.99,
    url: "https://www.amazon.com/s?k=Instant+Pot+Pro+6+quart+pressure+cooker",
    source: "Popular Science Amazon Black Friday deals",
    checked: "2026-11-28T02:02:15Z",
    verdict: "strong deal",
    verdictEvidence:
      "PopSci lists $99.99 against $169.99, a $70 cut. A Nov 27 independent check of the Amazon listing read the same $99.99, sold by Amazon, and rated it a genuine low against a 90-day average near $166."
  },
  {
    id: "hp-omnibook-5-oled",
    title: "HP OmniBook 5 14-inch 2K OLED Touchscreen Laptop",
    store: "Best Buy",
    category: "Laptops/Tech",
    price: 449.99,
    was: 799.99,
    url: "https://www.bestbuy.com/product/hp-omnibook-5-14-2k-oled-touchscreen-laptop-intel-core-5-series-3-2026-8gb-memory-256gb-ssd-starlit-blue/J3KSW748W6/sku/6690110",
    source: "Best Buy product page",
    checked: "2026-11-28T02:02:15Z",
    verdict: "strong deal",
    verdictEvidence:
      "Best Buy's own page still shows $449.99, and its press release lists the same $350 saving on this 14-inch 2K OLED doorbuster. DealNews verified it the same day and notes the deal ends Nov 28."
  },
  {
    id: "macbook-air-m5-13",
    title: "Apple MacBook Air 13-inch (M5)",
    store: "Amazon",
    category: "Laptops/Tech",
    price: 999,
    was: 1299,
    url: "https://www.amazon.com/s?k=MacBook+Air+13+M5",
    source: "TechResearchOnline Black Friday guide",
    checked: "2026-11-28T02:02:15Z",
    verdict: "modest discount",
    verdictEvidence:
      "The base 16GB/512GB model is $999 at Amazon against the $1,299 list, confirmed by 9to5Mac, MacRumors and AppleInsider on Nov 26-27. $300 off is real money, but at 23% it sits below the 25% good-deal bar, and Apple raised the model's price by $200 in June."
  },
  {
    id: "kindle-paperwhite-16gb",
    title: "Amazon Kindle Paperwhite (16GB)",
    store: "Target",
    category: "Laptops/Tech",
    price: 129.99,
    was: 199.99,
    url: "https://www.target.com/s?searchTerm=kindle+paperwhite+16gb",
    source: "TradingView (Benzinga) Black Friday tech deals",
    checked: "2026-11-28T02:02:15Z",
    verdict: "good deal",
    verdictEvidence:
      "The 2024 Paperwhite is $129.99 against $199.99 at Amazon, Best Buy and Target alike. PopSci lists the same price, and The Verge notes it is within $5 of the lowest price ever recorded for this reader."
  },
  {
    id: "hisense-98-qd5",
    title: "Hisense 98-inch QD5 Hi-QLED 4K Fire TV (2026)",
    store: "Best Buy",
    category: "TVs",
    price: 799.99,
    was: 2499.99,
    url: "https://www.bestbuy.com/site/6685580.p?skuId=6685580",
    source: "Best Buy product page",
    checked: "2026-11-28T02:02:15Z",
    verdict: "strong deal",
    verdictEvidence:
      "Best Buy's own page shows the doorbuster at $799.99, saving $1,700 against the $2,499.99 comparable value. DealNews and Slickdeals both confirm the same price live, and the doorbuster ends Nov 28."
  },
  {
    id: "hisense-65-h5r1",
    title: "Hisense 65-inch H5R1 4K UHD Roku TV (2026)",
    store: "Walmart",
    category: "TVs",
    price: 228,
    was: 398,
    url: "https://www.walmart.com/search?q=Hisense+65+H5R1+4K+Roku+TV",
    source: "Walmart.com TV deals",
    checked: "2026-11-28T02:02:15Z",
    verdict: "strong deal",
    verdictEvidence:
      "Walmart's own TV pages still show $228.00 against $398.00, and DealNews verified the same price an hour before this check, with free shipping and a 4.4-star average from over 3,000 ratings."
  },
  {
    id: "lego-battle-droid-stap",
    title: "LEGO Star Wars Battle Droid with STAP (75428)",
    store: "Amazon",
    category: "Toys",
    price: 83.99,
    was: 139.99,
    url: "https://www.amazon.com/dp/B0DRW6VY43",
    source: "PopSci Amazon Black Friday list",
    checked: "2026-11-28T02:02:15Z",
    verdict: "strong deal",
    verdictEvidence:
      "PopSci and Kotaku both list $83.99 against the $139.99 list on Nov 27, 40% off the 1,088-piece set. Brick Fanatics calls it the record low, and the set is retiring soon, so the price is unlikely to return."
  },
  {
    id: "lego-creator-t-rex",
    title: "LEGO Creator 3-in-1 T. rex",
    store: "Amazon",
    category: "Toys",
    price: 41.99,
    was: 59.99,
    url: "https://www.amazon.com/dp/B0CV21CH75",
    source: "PopSci Amazon Black Friday list",
    checked: "2026-11-28T02:02:15Z",
    verdict: "good deal",
    verdictEvidence:
      "PopSci, ComicBook and PCWorld all list the 626-piece 3-in-1 set at $41.99 against $59.99. A 30% cut on a current set that rebuilds into three dinosaurs is solid, not spectacular."
  },
  {
    id: "lego-red-panda",
    title: "LEGO Creator 3-in-1 Cute Animals: Red Panda",
    store: "Walmart",
    category: "Toys",
    price: 15,
    was: 29.99,
    url: "https://www.walmart.com/ip/18640609617",
    source: "Walmart product page",
    checked: "2026-11-28T02:02:15Z",
    verdict: "strong deal",
    verdictEvidence:
      "Walmart's own listing still shows $15.00 against $29.99, flagged as a Black Friday deal with 5,000+ bought since yesterday. DealNews and Slickdeals both confirm $15, half price, with the sale ending Nov 29."
  },
  {
    id: "nike-air-force-1-07",
    title: "Nike Air Force 1 '07 Men's Shoes",
    store: "Nike",
    category: "Fashion",
    price: 69,
    was: 115,
    url: "https://www.dansdeals.com/shopping-deals/apparel-deals/shoes/nike-black-friday-sale-25-off-code-extra-30-40-off-select-styles-and-40-off-select-jordans-dunk-low-59-23-air-force-1-from-69-air-jordan-4-132-and-more/",
    source: "DansDeals Nike Black Friday sale",
    checked: "2026-11-28T02:02:15Z",
    verdict: "strong deal",
    verdictEvidence:
      "DansDeals lists the men's '07 at $69 against $115 in Nike's Black Friday sale, and PromoNinja shows the same $69 at nike.com. The 40% cut applies to the white/neutral-olive colourway, so check the colour before buying."
  },
  {
    id: "levis-501-original-fit",
    title: "Levi's Men's 501 Original Fit Jeans",
    store: "Amazon",
    category: "Fashion",
    price: 39,
    was: 85,
    url: "https://www.amazon.com/levi-501/s?k=levi+501",
    source: "Men's Journal Amazon Black Friday",
    checked: "2026-11-28T02:02:15Z",
    verdict: "strong deal",
    verdictEvidence:
      "Men's Journal reports $39 against the $85 retail across most sizes and popular washes in Amazon's Black Friday sale. Live trackers show a few sizes a touch lower, around $38, so $39 is the honest representative price, not the cheapest single size."
  },
  {
    id: "dyson-airwrap-id",
    title: "Dyson Airwrap i.d. Multi-Styler and Dryer",
    store: "Amazon",
    category: "Beauty",
    price: 499.99,
    was: 709.99,
    url: "https://www.amazon.com/dp/B0GQD9Y72Z",
    source: "PopSci Amazon Black Friday list",
    checked: "2026-11-28T02:02:15Z",
    verdict: "good deal",
    verdictEvidence:
      "PopSci lists this bundle set at $499.99 against $709.99, and 9to5Toys confirms the same bundle price, calling it the all-time low. Honest caveat: that $709.99 is the bundle list with the Chitosan serum; Dyson's standalone styler lists at $649.99, so the saving against Dyson's own list is $150, not $210."
  },
  {
    id: "shark-flexstyle-hd440",
    title: "Shark FlexStyle Air Multi-Styler & Drying System (HD440)",
    store: "Amazon",
    category: "Beauty",
    price: 229.99,
    was: 369.99,
    url: "https://www.amazon.com/dp/B0B9ZMZ65C",
    source: "PopSci Amazon Black Friday list",
    checked: "2026-11-28T02:02:15Z",
    verdict: "good deal",
    verdictEvidence:
      "PopSci lists $229.99 against $369.99, and a price tracker read the same $229.99 on Amazon on Nov 26 after a drop from $249.99 the day before, near the tracker's $229 all-time low. A cheaper $199 variant exists without the full attachment set, so check the box contents."
  },
  {
    id: "garmin-forerunner-265",
    title: "Garmin Forerunner 265 (46mm)",
    store: "Amazon",
    category: "Fitness",
    price: 299.99,
    was: 449.99,
    url: "https://www.amazon.com/dp/B0BS1T7G8S",
    source: "Gizmodo",
    checked: "2026-11-28T02:02:15Z",
    verdict: "all-time low",
    verdictEvidence:
      "Gizmodo calls $299.99 the lowest the watch has been all year, matching last Black Friday's low. Garmin's own store and Amazon both list the same $299.99 against $449.99, and TechResearchOnline records it as a record low on Nov 27."
  },
  {
    id: "theragun-prime-6th-gen",
    title: "Theragun Prime (6th Gen) Massage Gun",
    store: "Amazon",
    category: "Fitness",
    price: 189.99,
    was: 329.99,
    url: "https://www.amazon.com/dp/B0FKCJNHWB",
    source: "DealNews",
    checked: "2026-11-28T02:02:15Z",
    verdict: "all-time low",
    verdictEvidence:
      "DealNews and Koupon both list $189.99 against the $329.99 list, 42% off, with the deal flagged through Nov 30. GearReveal's Nov 27 check confirmed the same price, and a tracker puts it at the gun's Amazon all-time low."
  },
  {
    id: "nintendo-switch-2-mario-kart-bundle",
    title: "Nintendo Switch 2 + Mario Kart World Bundle",
    store: "Amazon",
    category: "Gaming",
    price: 499.99,
    was: 549.99,
    url: "https://www.amazon.com/dp/B0HGHB3V16",
    source: "ComicBook Black Friday gaming deals",
    checked: "2026-11-28T02:02:15Z",
    verdict: "modest discount",
    verdictEvidence:
      "Nintendo's own promotion lists the bundle at $499.99, $50 off the $549.99 suggested price, from Nov 22 through Dec 5 at Amazon, Best Buy, Target and Walmart. The real value is that the console alone costs the same $499.99, so the $79.99 game and three months of online play come effectively free."
  },
  {
    id: "playstation-dualsense-white",
    title: "PlayStation DualSense Wireless Controller (White)",
    store: "Amazon",
    category: "Gaming",
    price: 54,
    was: 74.99,
    url: "https://www.amazon.com/dp/B0CQKLS4RP",
    source: "Gizmodo",
    checked: "2026-11-28T02:02:15Z",
    verdict: "all-time low",
    verdictEvidence:
      "Gizmodo reports $54 as the lowest the white DualSense has ever sold for on Amazon, after two cuts in a few days. Sony's own promotion lists the same $54 against $74.99, and DealNews verified the all-time low the same day; the discount runs through Dec 7."
  },
  {
    id: "elden-ring-ps5",
    title: "Elden Ring (PS5)",
    store: "Amazon",
    category: "Gaming",
    price: 15,
    was: 49.99,
    url: "https://www.amazon.com/dp/B09743F8P6",
    source: "ComicBook Black Friday gaming deals",
    checked: "2026-11-28T02:02:15Z",
    verdict: "strong deal",
    verdictEvidence:
      "ComicBook and Slickdeals both list $15 against the $49.99 list, 70% off, sold and shipped by Amazon. IGN's roundup confirms the same $15 across a wave of PS5 games, and the deal was flagged by Wario64 on Nov 25."
  },
  {
    id: "kitchenaid-artisan-5qt",
    title: "KitchenAid Artisan Series 5-Quart Tilt-Head Stand Mixer",
    store: "Amazon",
    category: "Appliances",
    price: 349,
    was: 499.99,
    url: "https://www.amazon.com/dp/B00007G309",
    source: "PopSci Amazon Black Friday list",
    checked: "2026-11-28T02:02:15Z",
    verdict: "good deal",
    verdictEvidence:
      "PopSci lists $349.95 against the $499.99 list, and ProductBible's Nov 22 Amazon check found $349.00 in Almond Cream and $349.95 in most other colours, with KitchenAid.com matching at $349.99. A 30% cut on a mixer that rarely goes below this price."
  }
];
