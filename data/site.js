export const SITE_LAST_VERIFIED = "2026-12-04";
export const SITE_LAST_VERIFIED_LABEL = "December 4, 2026";

export function slugifyHeading(text = "") {
  return String(text)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64);
}

export const site = {
  name: "Alpine Lodge",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://alpinelodgewva.com",
  bookingUrl:
    process.env.NEXT_PUBLIC_BOOKING_URL ||
    "https://hotels.cloudbeds.com/reservation/6qyVUk",
  phone: "304-259-5245",
  email: "office@alpinelodgewva.com",
  address: {
    street: "850 Sawmill Lane",
    city: "Davis",
    state: "WV",
    postalCode: "26260"
  },
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/alpinelodgewva/" },
    {
      label: "Facebook",
      href: "https://www.facebook.com/profile.php?id=100054325968937"
    },
    { label: "TikTok", href: "https://www.tiktok.com/@alpine.lodge" },
    { label: "YouTube", href: "https://www.youtube.com/@alpinelodgewv" }
  ]
};

export const nav = [
  { label: "Rooms", href: "/rooms" },
  { label: "Location", href: "/location" },
  { label: "Experiences", href: "/experiences" },
  { label: "Crew Stays", href: "/crew-lodging-davis-wv" },
  { label: "FAQ", href: "/faq" }
];

export const highlights = [
  "850 Sawmill Lane in Davis, WV",
  "Rooms from $99 on select dates",
  "About 5 minutes from Blackwater Falls",
  "Pet-friendly rooms available",
  "Wi-Fi, refrigerator, private bath"
];

export const rateSignal = {
  eyebrow: "Rooms from $99",
  headline: "Rooms from $99 on select dates, with live rates before you reserve.",
  body:
    "Rates can shift by season and availability. The direct booking page shows the current room options, dates, and price before you commit.",
  cta: "Check Live Rates",
  headerNote: "Book direct"
};

export const googleReviewsUrl =
  "https://www.google.com/travel/hotels/entity/ChgI-5Tq9trp-JDxARoLL2cvMXZjNmYyZzYQAQ?hl=en&ap=ugEHcmV2aWV3cw";

export const guestQuotes = [
  {
    name: "Matt Clark",
    source: "Google review",
    sourceUrl: googleReviewsUrl,
    rating: 5,
    context: "Group stay for a half marathon",
    text: "The hotel was clean and comfortable and great for a group.",
    segment: "group"
  },
  {
    name: "Verified Google guest",
    source: "Google review",
    sourceUrl: googleReviewsUrl,
    rating: 5,
    context: "Overnight stay in Davis",
    text: "Quiet, very large, well-insulated rooms.",
    segment: "room"
  },
  {
    name: "Bill Barowsky",
    source: "Google review",
    sourceUrl: googleReviewsUrl,
    rating: 5,
    context: "Business traveler who planned a two-week work stay",
    text: "This place was wonderful.",
    segment: "work"
  }
];

export const rooms = [
  {
    title: "King Room",
    bedSummary: "1 King bed · Solo travelers & couples",
    image: "/images/alpine-lodge-king-room-2.jpg",
    alt: "King guest room at Alpine Lodge in Davis, West Virginia",
    caption: "1 King bed · Private bath, refrigerator, TV & Wi-Fi",
    description:
      "A straightforward Davis room for solo travelers or couples who want a clean place to shower, keep drinks cold, and sleep before the next trail or ski day. Includes private bathroom, refrigerator, flat-screen TV, Wi-Fi, and DirecTV."
  },
  {
    title: "Two-Queen Room",
    bedSummary: "2 Queen beds · Friends, families & pet stays",
    image: "/images/alpine-lodge-two-queen-room.jpg",
    alt: "Two-queen guest room at Alpine Lodge in Davis, West Virginia",
    caption: "2 Queen beds · Designated pet-friendly options available",
    description:
      "Extra sleeping space for friends, families, or crew teammates sharing a Davis base. Designated pet-friendly rooms are available on select room types — confirm current availability and pet terms when booking."
  },
  {
    title: "Three-Bed Group Room",
    bedSummary: "3 beds · Ski groups, biking crews & families",
    image: "/images/alpine-lodge-three-bed-room.jpg",
    alt: "Spacious three-bed guest room at Alpine Lodge in Davis, West Virginia",
    caption: "3 beds · Room for groups & gear",
    description:
      "Spacious multi-bed layout built for ski weekends, mountain biking groups, or longer work stays. Keep everyone under one roof minutes from Blackwater Falls, Timberline, and downtown Davis."
  }
];

export const amenities = [
  "Private bathroom",
  "Refrigerator",
  "Flat-screen TV",
  "Free Wi-Fi",
  "DirecTV",
  "Irons and ironing boards",
  "Ice machine",
  "Laundry machines",
  "Coffee makers available at the front desk",
  "Designated pet-friendly rooms",
  "Easy access to Davis and nearby attractions",
  "Direct online reservations"
];

export const amenityGroups = [
  {
    title: "In Every Room",
    items: [
      "Private bathroom",
      "In-room refrigerator",
      "Flat-screen TV with DirecTV",
      "Free Wi-Fi",
      "Irons and ironing boards"
    ]
  },
  {
    title: "On Property",
    items: [
      "Ice machine",
      "Laundry machines",
      "Coffee makers at the front desk",
      "Area hiking maps at the office"
    ]
  },
  {
    title: "Policies & Booking",
    items: [
      "Designated pet-friendly rooms (confirm when booking)",
      "Smoke-free guest rooms",
      "Direct online reservations with live rates",
      "Group booking options by phone"
    ]
  }
];

export const stayEssentials = [
  {
    label: "Check-in / Check-out",
    value: "4:00pm check-in · 11:00am check-out",
    note: "Early check-in is accommodated when availability allows."
  },
  {
    label: "Office Hours & Late Arrival",
    value: "Office open 3:00pm – 8:00pm",
    note: "Arriving after 8:00pm? Call 304-259-5245 ahead so the lodge can coordinate check-in."
  },
  {
    label: "Cancellation Policy",
    value: "24-hour notice (except holiday weekends)",
    note: "Confirm the exact cancellation terms for your dates on the booking page."
  },
  {
    label: "Pets & Dining Notes",
    value: "Designated pet rooms · No on-site dining",
    note: "Confirm pet room availability when booking. Breakfast is not included and Sawmill Restaurant is permanently closed — downtown Davis dining is ~2 minutes away."
  }
];

export const amenityHighlights = [
  {
    title: "Free Wi-Fi",
    detail: "Stay connected after the day outside.",
    icon: "wifi"
  },
  {
    title: "Private bath",
    detail: "Every room has its own bathroom.",
    icon: "bath"
  },
  {
    title: "In-room refrigerator",
    detail: "Keep drinks, leftovers, and trail snacks cold.",
    icon: "refrigerator"
  },
  {
    title: "Flat-screen TV",
    detail: "Easy reset time after waterfalls, trails, or ski laps.",
    icon: "tv"
  },
  {
    title: "Pet-friendly rooms",
    detail: "Designated rooms are available; confirm current policy when booking.",
    icon: "paw"
  },
  {
    title: "Direct reservations",
    detail: "Current rates and room options through Alpine Lodge booking.",
    icon: "booking"
  }
];

export const distances = [
  {
    place: "Downtown Davis",
    time: "about 2 minutes",
    note: "Food, shops, coffee, breweries, and small-town mountain character."
  },
  {
    place: "Blackwater Falls State Park",
    time: "about 5 minutes",
    note: "Waterfalls, overlooks, trails, sled run, cabins, and scenic drives."
  },
  {
    place: "Thomas, WV",
    time: "about 10 minutes",
    note: "Music, galleries, shops, restaurants, and The Purple Fiddle."
  },
  {
    place: "Canaan Valley",
    time: "about 15 minutes",
    note: "Hiking, wildlife, resort activities, skiing, tubing, and scenic views."
  },
  {
    place: "Timberline Mountain",
    time: "about 20 minutes",
    note: "Downhill skiing, snowboarding, mountain views, and winter weekends."
  },
  {
    place: "White Grass Ski Touring Center",
    time: "about 20 minutes",
    note: "Cross-country skiing, snowshoeing, lessons, rentals, and cafe culture."
  }
];

export const experiences = [
  {
    slug: "blackwater-falls-lodging",
    title: "Blackwater Falls Lodging",
    heroTitle: "Stay 5 minutes from Blackwater Falls State Park",
    eyebrow: "Waterfalls & state park days",
    proximity: "local",
    seasonTag: "all-year",
    seoTitle: "Lodging Near Blackwater Falls State Park | Alpine Lodge Davis WV",
    description:
      "Stay about 5 minutes from Blackwater Falls State Park at Alpine Lodge in Davis, WV, with rooms from $99 on select dates.",
    image: "/images/blackwater-falls.jpg",
    alt: "Blackwater Falls near Davis, West Virginia",
    distance: "about 5 minutes from Alpine Lodge",
    budget: "Free to low-cost park day",
    bestFor: ["waterfalls", "families", "photos", "short hikes", "scenic drives"],
    season: "All year, with strong fall and winter scenery",
    officialLink: "https://wvstateparks.com/parks/blackwater-falls-state-park/",
    body: [
      "Alpine Lodge (850 Sawmill Lane, Davis, WV 26260) sits about 5 minutes by car from Blackwater Falls State Park, with King, Two-Queen, and Three-Bed guest rooms starting from $99 on select dates. Check-in starts at 4:00pm (office open 3:00pm–8:00pm; call 304-259-5245 ahead for late arrivals).",
      "Staying in central Davis puts you about 2 minutes from downtown dining and shops, directly across the street from Blackwater Bikes, and 10 minutes from Thomas—letting you spend more of your trip budget on trails, meals, lift tickets, and music instead of resort room markups."
    ],
    tips: [
      "Go early or late for easier parking and softer light.",
      "Bring layers; the park can feel cooler than town.",
      "Pair the falls with dinner or music in Davis or Thomas."
    ]
  },
  {
    slug: "canaan-valley-lodging",
    title: "Canaan Valley Lodging",
    heroTitle: "Affordable Davis basecamp near Canaan Valley",
    eyebrow: "Four-season recreation",
    proximity: "local",
    seasonTag: "all-year",
    seoTitle: "Affordable Lodging Near Canaan Valley WV | Alpine Lodge",
    description:
      "Use Alpine Lodge in Davis as a fair-priced base about 15 minutes from Canaan Valley hiking, skiing, tubing, wildlife viewing, and scenic drives.",
    image: "/images/alpine-lodge-local-view.jpg",
    alt: "Highland mountain valley landscape near Davis and Canaan Valley, West Virginia",
    distance: "about 15 minutes from Alpine Lodge",
    budget: "Mix of free, low-cost, and paid activities",
    bestFor: ["skiing", "families", "wildlife", "hiking", "scenic drives"],
    season: "Winter, summer, and fall are especially popular",
    officialLink: "https://www.canaanresort.com/",
    body: [
      "Canaan Valley gives visitors a wide menu of mountain days: winter recreation, summer hiking, wildlife viewing, tubing, and scenic drives. Alpine Lodge keeps you close without making resort lodging the main expense.",
      "Stay in Davis and use more of the trip budget for lift tickets, meals, rentals, gas, and one more night in the mountains."
    ],
    tips: [
      "Check resort and park pages for current hours before driving over.",
      "Build extra time into winter travel plans.",
      "Combine Canaan Valley with a Blackwater Falls stop for a full outdoor day."
    ]
  },
  {
    slug: "timberline-mountain-lodging",
    title: "Timberline Mountain Lodging",
    heroTitle: "Downhill ski weekends near Timberline Mountain",
    eyebrow: "Downhill ski weekends",
    proximity: "local",
    seasonTag: "winter",
    seoTitle: "Lodging Near Timberline Mountain, Davis WV | Alpine Lodge",
    description:
      "Stay at Alpine Lodge in Davis, about 20 minutes from Timberline Mountain skiing, snowboarding, lift-served mountain days, and winter weekends.",
    image: "/images/white-grass-ski-touring.jpg",
    alt: "Snowy winter ski terrain near Davis and Canaan Valley, West Virginia",
    distance: "about 20 minutes from Alpine Lodge",
    budget: "Save on lodging, spend on the mountain",
    bestFor: ["skiing", "snowboarding", "groups", "winter weekends"],
    season: "Winter, with scenic mountain visits in warmer months",
    officialLink: "https://www.timberlinemountain.com/",
    body: [
      "Timberline Mountain is one of the big winter reasons people come to Davis and Canaan Valley. Alpine Lodge gives skiers and snowboarders a Davis room about 20 minutes from the mountain.",
      "It works especially well for groups and value-minded visitors who plan to ski all day, eat nearby, and come back to a straightforward room at night."
    ],
    tips: [
      "Reserve early for winter weekends and holiday periods.",
      "Confirm lift ticket, rental, and lesson details directly with Timberline.",
      "Pack boot mats, layers, and dry socks for the room."
    ]
  },
  {
    slug: "white-grass-ski-lodging",
    title: "White Grass Ski Lodging",
    heroTitle: "Cross-country ski weekends near White Grass",
    eyebrow: "Nordic skiing & snowshoeing",
    proximity: "local",
    seasonTag: "winter",
    seoTitle: "Lodging Near White Grass Ski Touring Center | Alpine Lodge",
    description:
      "Plan a cross-country ski or snowshoe weekend with Alpine Lodge in Davis, about 20 minutes from White Grass Ski Touring Center.",
    image: "/images/white-grass-ski-touring.jpg",
    alt: "Cross-country ski trails at White Grass Ski Touring Center in West Virginia",
    distance: "about 20 minutes from Alpine Lodge",
    budget: "Fair-priced winter adventure",
    bestFor: ["cross-country skiing", "snowshoeing", "couples", "quiet weekends"],
    season: "Winter snow conditions",
    officialLink: "https://whitegrass.com/",
    body: [
      "White Grass is part of what makes the Canaan Valley area feel different from ordinary ski destinations: Nordic trails, snowshoe routes, lessons, rentals, and cafe culture.",
      "Alpine Lodge keeps the trip grounded in Davis, with White Grass about 20 minutes away and food, music, and a warm room waiting after a day in the snow."
    ],
    tips: [
      "Check snow conditions before you go.",
      "Ask White Grass directly about lessons, rentals, and trail status.",
      "Leave room in the plan for a slow meal after skiing."
    ]
  },
  {
    slug: "nrocks-via-ferrata-lodging",
    title: "NROCKS Via Ferrata",
    heroTitle: "Davis lodging for NROCKS Via Ferrata day trips",
    eyebrow: "Guided climbing & zip lines",
    proximity: "daytrip",
    seasonTag: "warm",
    seoTitle: "Lodging Near NROCKS Via Ferrata | Alpine Lodge Davis WV",
    description:
      "Stay at Alpine Lodge in Davis, WV, about an hour from NROCKS Outdoor Adventures, home of the Via Ferrata, zip line canopy tour, and guided rock climbing.",
    image: "/images/dolly-sods-autumn-road.jpg",
    alt: "Potomac Highlands mountain road on the drive from Davis toward NROCKS",
    distance: "about 1 hour from Alpine Lodge",
    budget: "Paid guided adventure; reserve ahead",
    bestFor: ["via ferrata", "climbing", "zip lines", "groups", "bucket-list days"],
    season: "Check NROCKS for current tour dates and conditions",
    officialLink: "https://nrocks.com/",
    body: [
      "NROCKS Outdoor Adventures is the big guided-adventure day within reach of Davis: a Via Ferrata climbing route across the famous Nelson Rocks fins, plus a zip line canopy tour and top-rope climbing. The scenic drive from Alpine Lodge runs through Canaan Valley and takes about an hour.",
      "It pairs naturally with a Davis stay: sleep and eat in town at fair prices, spend the day on the rock, and come back to a straightforward room instead of paying adventure-resort lodging rates."
    ],
    tips: [
      "Reserve your tour directly with NROCKS well in advance; guided spots fill up.",
      "Confirm age, fitness, and weather requirements with NROCKS before you book.",
      "Make it a full day: the drive over through Canaan Valley is part of the experience."
    ]
  },
  {
    slug: "cheat-river-rafting-lodging",
    title: "Cheat River Rafting",
    heroTitle: "Davis basecamp for Cheat River whitewater rafting",
    eyebrow: "Whitewater & river days",
    proximity: "daytrip",
    seasonTag: "warm",
    seoTitle: "Lodging Near Cheat River Rafting | Alpine Lodge Davis WV",
    description:
      "Stay at Alpine Lodge in Davis, WV, about an hour and a quarter from Cheat River Outfitters in Albright, home of guided Cheat Canyon and Cheat Narrows whitewater rafting.",
    image: "/images/fly-fishing-blackwater-river.jpg",
    alt: "West Virginia mountain river water near Davis",
    distance: "about 1 hour 15 minutes from Alpine Lodge",
    budget: "Paid guided trip; reserve ahead",
    bestFor: ["whitewater rafting", "groups", "adventure days", "spring trips", "families on the Narrows"],
    season: "Spring high water for the Canyon; the Narrows runs through the warm months",
    officialLink: "https://www.cheatriveroutfitters.com/",
    body: [
      "Cheat River Outfitters in Albright has been running guided whitewater since 1975. The big one is the Cheat Canyon: a 13-mile, 6-to-7-hour run of Class III-V rapids through a wilderness canyon, best in the spring melt from March into early June and again after heavy rain. For a shorter, easier day, the Class II-III Cheat Narrows runs as a half-day trip.",
      "Davis makes a sensible base for it. Sleep and eat in town at fair prices, drive over for the river day, and come back to a straightforward room instead of paying adventure-resort rates."
    ],
    tips: [
      "Book directly with Cheat River Outfitters and ask about water levels before you commit to a date.",
      "The Canyon trip has an age minimum and an early departure; the Narrows is the better pick for younger or first-time paddlers.",
      "Pack dry clothes, secured shoes, and a towel for the drive back to Davis."
    ]
  },
  {
    slug: "mountain-biking-davis-wv",
    title: "World Class Mountain Biking",
    heroTitle: "Mountain biking basecamp across from Blackwater Bikes",
    eyebrow: "Trails & bike weekends",
    proximity: "local",
    seasonTag: "warm",
    seoTitle: "Lodging Near World Class Mountain Biking | Alpine Lodge Davis WV",
    description:
      "Stay at Alpine Lodge in Davis, WV, directly across the street from Blackwater Bikes and minutes from the Canaan Valley, Plantation Trail, and Blackwater Falls singletrack that made this area a mountain biking destination.",
    image: "/images/downtown-davis-wv.jpeg",
    alt: "Downtown Davis, West Virginia, where Blackwater Bikes sits across the street from Alpine Lodge",
    distance: "Blackwater Bikes is across the street; most trailheads are 5 to 20 minutes away",
    budget: "Free trail access; paid rentals, service, and shop gear",
    bestFor: ["mountain biking", "bike rentals", "singletrack", "gravel riding", "fall rides"],
    season: "Late spring through fall, with the best dirt in summer and early autumn",
    officialLink: "https://www.blackwaterbikes.com/",
    body: [
      "Davis sits in the middle of some of the best riding in the East. Rocky, rooty, high-elevation singletrack runs through the Canaan backcountry and Blackwater Falls State Park, Camp 70 Road and Canaan Loop Road open up long gravel days, and the trails around Canaan Valley and Timberline fill out everything in between. It is technical, it is scenic, and it rides nothing like the flow trails most visitors are used to.",
      "Blackwater Bikes is directly across the street from Alpine Lodge. Alpine Lodge does not rent bikes, but the shop does, along with repairs, parts, and the current word on what is rideable that week. That is the whole reason this works as a base: park once, walk over for a rental or a tune, ride, then walk back to a room in town instead of driving in from somewhere else.",
      "Put the savings into the trip. A fair-priced room in Davis leaves room in the budget for a rental, a shuttle day, dinner in town, and a second ride before you drive home."
    ],
    tips: [
      "Stop in at Blackwater Bikes for current trail conditions before you commit to a route; the high country holds water and blowdown longer than people expect.",
      "Bring more tire and more brake than you think you need. The rock here is real, and Plantation Trail is a slow, technical grind rather than a fast loop.",
      "Cell service is thin once you are on the trails, so download maps and tell the front desk your plan for a long ride."
    ]
  },
  {
    slug: "dolly-sods-weekend",
    title: "Dolly Sods Weekend",
    heroTitle: "Davis lodging for a Dolly Sods Wilderness weekend",
    eyebrow: "Big views & wild terrain",
    proximity: "daytrip",
    seasonTag: "warm",
    seoTitle: "Dolly Sods Weekend Lodging Near Davis WV | Alpine Lodge",
    description:
      "Make Alpine Lodge your Davis base for a Dolly Sods weekend with hiking, scenic drives, big views, and a room in town before and after the trail day.",
    image: "/images/dolly-sods-autumn-road.jpg",
    alt: "Misty autumn forest road in Dolly Sods Wilderness",
    distance: "drive times vary by trailhead and road conditions",
    budget: "Free outdoor adventure with planning required",
    bestFor: ["hiking", "photography", "scenic drives", "experienced outdoors visitors"],
    season: "Late spring through fall, depending on road and weather conditions",
    officialLink:
      "https://www.fs.usda.gov/recarea/mnf/recarea/?recid=12366",
    body: [
      "Dolly Sods is one of the region's signature wild landscapes, but it rewards planning. Weather, road access, maps, and trail choices matter more here than they do for a quick overlook stop.",
      "Alpine Lodge gives hikers a Davis room before and after a bigger outdoor day, with meals, supplies, and a reset close by in town."
    ],
    tips: [
      "Carry offline maps and do not rely only on cell service.",
      "Check road access and weather before choosing a trailhead.",
      "Bring extra layers; conditions can change quickly."
    ]
  },
  {
    slug: "thomas-wv-music-food",
    title: "Thomas, WV Music & Food",
    heroTitle: "Stay 10 minutes from Thomas music, food & galleries",
    eyebrow: "Small-town nights out",
    proximity: "local",
    seasonTag: "all-year",
    seoTitle: "Stay Near Thomas WV Music, Food & The Purple Fiddle | Alpine Lodge",
    description:
      "Stay in Davis at Alpine Lodge, about 10 minutes from Thomas, WV music, galleries, restaurants, shops, and The Purple Fiddle.",
    image: "/images/thomas-west-virginia-east-avenue.jpg",
    alt: "Historic brick buildings on East Avenue in Thomas, West Virginia",
    distance: "about 10 minutes from Alpine Lodge",
    budget: "Low-cost exploring, food, drinks, and ticketed shows",
    bestFor: ["music", "food", "couples", "friends", "rainy days"],
    season: "All year",
    officialLink: "https://purplefiddle.com/",
    body: [
      "A Davis weekend is not only trails and waterfalls. Thomas adds music, food, galleries, shops, and a small-town evening scene about 10 minutes from Alpine Lodge.",
      "Book the Davis room, then spend the evening on dinner, drinks, music, and local shops."
    ],
    tips: [
      "Check show calendars before booking your dates.",
      "Plan transportation if your night includes drinks.",
      "Use rainy weather as a reason to explore galleries, shops, and restaurants."
    ]
  },
  {
    slug: "hiking-near-davis-wv",
    title: "Hiking Near Davis, WV",
    heroTitle: "Davis lodging close to Tucker County hiking trails",
    eyebrow: "Trails close to town",
    proximity: "local",
    seasonTag: "warm",
    seoTitle: "Hiking Near Davis WV | Budget Lodging at Alpine Lodge",
    description:
      "Find Davis, WV lodging near Blackwater Falls trails, Canaan Valley paths, Dolly Sods, and Monongahela National Forest outings.",
    image: "/images/alpine-lodge-property.jpeg",
    alt: "Forested mountain ridge landscape near Davis, West Virginia",
    distance: "trail options from minutes away to longer scenic drives",
    budget: "Mostly free outdoor days",
    bestFor: ["hiking", "families", "couples", "solo travelers", "fall color"],
    season: "Spring through fall, with winter options depending on conditions",
    officialLink: "https://wvstateparks.com/parks/blackwater-falls-state-park/",
    body: [
      "Davis makes sense for hikers because trail options sit in several directions. Choose the day based on weather, energy, and the least experienced person in the group.",
      "Alpine Lodge is useful for travelers who want options: short waterfall walks, state park trails, valley views, and bigger Monongahela National Forest outings."
    ],
    tips: [
      "Match the trail to the least experienced person in the group.",
      "Carry water, layers, and offline directions.",
      "Ask local shops or official park offices for current trail advice."
    ]
  },
  {
    slug: "pet-friendly-lodging-davis-wv",
    title: "Pet-Friendly Davis, WV",
    heroTitle: "Pet-friendly rooms in central Davis, WV",
    eyebrow: "Bring the dog",
    proximity: "local",
    seasonTag: "all-year",
    seoTitle: "Pet-Friendly Lodging in Davis WV | Alpine Lodge",
    description:
      "Alpine Lodge offers designated pet-friendly rooms in Davis for travelers visiting Blackwater Falls, Canaan Valley, Thomas, and nearby trails.",
    image: "/images/alpine-lodge-room.jpg",
    alt: "Guest room at Alpine Lodge in Davis, West Virginia",
    distance: "central Davis location",
    budget: "Practical lodging for pet travelers",
    bestFor: ["dogs", "road trips", "hikers", "weekend getaways"],
    season: "All year",
    officialLink: site.bookingUrl,
    body: [
      "Alpine Lodge at 850 Sawmill Lane in Davis, WV offers designated pet-friendly guest rooms about 5 minutes from Blackwater Falls State Park, 10 minutes from Thomas, and 15 minutes from Canaan Valley. Every room includes a private bath, refrigerator, flat-screen TV with DirecTV, and free Wi-Fi.",
      "Because only select rooms are designated pet-friendly and availability fills quickly on peak mountain weekends, select a pet-friendly room type during direct booking or call 304-259-5245 (office open 3:00pm–8:00pm) to confirm current room availability and pet policies before you travel."
    ],
    tips: [
      "Book directly and confirm a designated pet-friendly room type ahead of arrival.",
      "Pack towels, waste bags, a leash, water bowls, and a familiar dog blanket for muddy trail paws.",
      "Confirm current leash and pet rules with West Virginia State Parks and Monongahela National Forest before hitting trailheads."
    ]
  }
];

export const tripGuides = [
  {
    slug: "budget-weekend-davis-wv",
    title: "A Budget Weekend in Davis, WV",
    seoTitle: "Budget Weekend in Davis WV | Affordable Alpine Lodge Trip Guide",
    description:
      "How to plan a low-cost Tucker County weekend from Sawmill Lane using free overlooks, packed lunches in your room fridge, and short drives.",
    image: "/images/downtown-davis-wv.jpeg",
    alt: "Downtown Davis, West Virginia near Alpine Lodge",
    audience: "Value-minded couples, friends, and families who want mountain scenery without resort surcharges.",
    tableTitle: "Low-cost vs. optional paid stops around Davis",
    tableColumns: ["Stop or Activity", "Typical Cost Tier", "Drive From Lodge", "Money-Saving Move"],
    tableRows: [
      ["Blackwater Falls boardwalk & overlooks", "Free park access", "~5 minutes", "Go early morning for open parking and soft light"],
      ["Downtown Davis dinner & walk", "Moderate local dining", "~2 minutes", "Use your in-room refrigerator for breakfast and snacks"],
      ["Canaan Valley scenic overlooks & short trails", "Free to low-cost", "~15 minutes", "Pack sandwiches and cold drinks before leaving Davis"],
      ["Thomas galleries & Purple Fiddle music", "Free browsing / ticketed shows", "~10 minutes", "Check show calendars in advance before committing"]
    ],
    caveatsTitle: "Budget caveats & common mistakes to avoid",
    caveats: [
      "Breakfast is not included at Alpine Lodge and the former Sawmill Restaurant is permanently closed—stock simple breakfast items or trail snacks in your in-room refrigerator so morning meals stay inexpensive.",
      "Off-peak rooms start from $99 on select dates, but October fall-foliage weekends and winter holiday periods sell out fast and carry stricter cancellation terms; check live dates early.",
      "Office hours run 3:00pm–8:00pm. If your Friday drive arrives after 8:00pm, call 304-259-5245 ahead of time so check-in is coordinated cleanly."
    ],
    days: [
      {
        label: "Friday Evening: Arrive & Stock the Fridge",
        items: [
          "Check in at 850 Sawmill Lane starting at 4:00pm and chill drinks, fruit, and lunch supplies in your room refrigerator.",
          "Walk or drive 2 minutes into downtown Davis for a relaxed local dinner instead of paying resort restaurant markups.",
          "Check the National Weather Service forecast for Tucker County so Saturday matches actual trail and visibility conditions."
        ]
      },
      {
        label: "Saturday: Free Waterfalls & High-Country Loop",
        items: [
          "Beat midday crowds at Blackwater Falls State Park (~5 minutes away) for the main boardwalk stairs, Lindy Point, and gentle forest paths.",
          "Eat your packed lunch between stops so your trip budget goes toward local coffee, gear, or an evening out.",
          "Spend late afternoon browsing East Avenue in Thomas (~10 minutes) for independent galleries and live music at The Purple Fiddle."
        ]
      },
      {
        label: "Sunday Morning: Scenic Drive Home",
        items: [
          "Check out by 11:00am and cruise south along WV-32 through Canaan Valley (~15 minutes) for wildlife viewing and valley overlooks.",
          "Pick one short loop trail or overlook before heading out toward Corridor H so you avoid rushing the drive home."
        ]
      }
    ]
  },
  {
    slug: "ski-weekend-without-resort-prices",
    title: "Ski Weekend Without Resort Prices",
    seoTitle: "Affordable Ski Weekend Near Timberline Mountain | Alpine Lodge",
    description:
      "Base in Davis for downhill laps at Timberline Mountain, cross-country touring at White Grass, and nearby rentals at Driftland Ski Shop.",
    image: "/images/white-grass-ski-touring.jpg",
    alt: "Snowy ski trails near Davis and Canaan Valley, West Virginia",
    audience: "Downhill skiers, snowboarders, Nordic tourers, and multi-bed ski groups keeping lodging practical.",
    tableTitle: "Comparing nearby winter areas from Alpine Lodge",
    tableColumns: ["Winter Destination", "Discipline", "Drive From Lodge", "Rental & Planning Note"],
    tableRows: [
      ["Driftland Ski Shop", "Equipment rentals & tuning", "~1/8 mile", "Closest rental stop before driving up the valley"],
      ["Timberline Mountain", "Downhill skiing & snowboarding", "~20 minutes", "Reserve lift tickets early on peak winter Saturdays"],
      ["White Grass Ski Touring Center", "Cross-country skiing & snowshoeing", "~20 minutes", "Confirm daily natural snow base and trail report"],
      ["Canaan Valley Resort", "Downhill skiing & snow tubing", "~15 minutes", "Good mixed-ability option for families and tubing"]
    ],
    caveatsTitle: "Winter travel trade-offs & snow caveats",
    caveats: [
      "Alpine Lodge is not slopeside—expect a ~15 to 20 minute drive on WV-32 to reach ski lifts, and allow extra time during active snow squalls.",
      "High-elevation Tucker County roads freeze fast after sunset; check WV 511 road conditions before leaving home and bring appropriate winter tires.",
      "Holiday ski weekends are excluded from the standard 24-hour cancellation window—confirm exact booking dates and cancellation rules on the live reservation page."
    ],
    days: [
      {
        label: "Pre-Trip Snow & Gear Prep",
        items: [
          "Book a King, Two-Queen, or Three-Bed Group room early for January–February weekends before slopeside overflow fills Davis.",
          "Check live snow reports, lift ticket availability, and rental policies directly with Timberline Mountain, White Grass, Canaan Valley Resort, or Driftland Ski Shop (~1/8 mile from the lodge).",
          "Pack boot trays or heavy-duty bags, extra dry wool socks, portable boot dryers, and cold-weather layers so gear dries overnight in the room."
        ]
      },
      {
        label: "Full Ski or Touring Day",
        items: [
          "Leave Davis early along WV-32 to catch first chair at Timberline Mountain or groomed Nordic tracks at White Grass.",
          "Use your in-room refrigerator to pack quick lunches and hydration if you want to skip pricey mid-mountain cafeteria lines.",
          "After the lifts close, drive back to Davis for a hot shower, warm dinner in town, and low-key recovery with DirecTV and Wi-Fi."
        ]
      },
      {
        label: "Sunday Half-Day & Departure",
        items: [
          "Check out by 11:00am (load ski bags in the car before morning runs if heading straight home afterward).",
          "Swap downhill crowds for a relaxed morning snowshoe or cross-country session at White Grass before starting the drive back."
        ]
      }
    ]
  },
  {
    slug: "rainy-day-davis-wv",
    title: "Rainy Day Ideas Around Davis",
    seoTitle: "Rainy Day Things To Do Near Davis WV | Alpine Lodge Guide",
    description:
      "Turn a wet Tucker County forecast into an indoor food, gallery, live-music, and misty-waterfall day loop between Davis and Thomas.",
    image: "/images/thomas-west-virginia-east-avenue.jpg",
    alt: "Historic brick storefronts along East Avenue in Thomas, West Virginia",
    audience: "Travelers adjusting outdoor plans when rain, low fog, or mountain storms roll through.",
    tableTitle: "Wet-weather backup matrix from Sawmill Lane",
    tableColumns: ["Weather Condition", "Best Pivot", "What to Skip", "Drive From Lodge"],
    tableRows: [
      ["Light rain or valley fog", "Blackwater Falls main boardwalk overlooks (dramatic high flow)", "Slippery rooty singletrack like Plantation Trail", "~5 minutes"],
      ["Steady all-day rain", "East Avenue galleries, shops, coffee & cafes in Thomas", "Exposed backcountry plateaus like Dolly Sods", "~10 minutes"],
      ["Evening storm", "Live music at The Purple Fiddle or dinner in downtown Davis", "Unlit rural forest roads after dark", "~2 to 10 minutes"],
      ["Soaked gear reset", "On-site laundry machines + warm shower + DirecTV/Wi-Fi", "Trying to air-dry soaked boots in a damp car", "On property"]
    ],
    caveatsTitle: "Wet-weather safety & local caveats",
    caveats: [
      "Technical trails around Davis (especially Plantation Trail and Canaan backcountry singletrack) hold standing water and slick rock roots long after rain stops—check with Blackwater Bikes across the street before riding.",
      "Do not head onto exposed Dolly Sods plateau trails during lightning, heavy fog, or high winds where cell reception is thin and temperatures drop quickly.",
      "Small-town gallery and restaurant hours in Davis and Thomas shift by season and weekday; verify opening hours directly before driving over."
    ],
    days: [
      {
        label: "Morning: Slow Coffee & Mist Overlooks",
        items: [
          "Skip an early exposed ridge hike and start slowly with coffee and breakfast in downtown Davis (~2 minutes from Alpine Lodge).",
          "If rainfall is light, walk the paved/boardwalk viewing platforms at Blackwater Falls (~5 minutes) where heavy rain turns the amber falls dramatic without deep mud."
        ]
      },
      {
        label: "Afternoon & Evening: East Avenue in Thomas",
        items: [
          "Drive 10 minutes up WV-32 to East Avenue in Thomas for independent art galleries, vintage/gift shops, warm soup or craft drinks, and afternoon acoustic sets.",
          "Check The Purple Fiddle show calendar (purplefiddle.com) for evening touring bands and tickets.",
          "Use Alpine Lodge's on-site laundry machines if trail clothes got drenched, then reset in a dry room for clearer skies tomorrow."
        ]
      }
    ]
  },
  {
    slug: "pet-friendly-weekend",
    title: "Pet-Friendly Mountain Weekend",
    seoTitle: "Pet-Friendly Weekend in Davis WV | Alpine Lodge Trip Guide",
    description:
      "Practical dog-travel logistics for designated pet-friendly rooms at Alpine Lodge, leashed park stops, and muddy-paw room prep.",
    image: "/images/alpine-lodge-queen-room.jpg",
    alt: "Guest room at Alpine Lodge with a bed and work table",
    audience: "Dog owners planning a road trip to Davis, Blackwater Falls, and Monongahela National Forest.",
    tableTitle: "Dog-friendly planning checklist for Davis stays",
    tableColumns: ["Trip Stage", "What to Confirm First", "Practical Packing / Prep", "Official Source / Action"],
    tableRows: [
      ["Booking your room", "Designated pet-friendly rooms are limited", "Select a pet-friendly room type or call 304-259-5245 (3pm–8pm)", "Direct booking page / Front desk"],
      ["State park walks", "Leash length and boardwalk access rules", "6-ft leash, waste bags, collapsible water bowl", "WV State Parks (wvstateparks.com)"],
      ["National Forest trails", "Current trailhead access & hunting-season visibility", "High-visibility collar/vest in fall, paw towels", "USDA Forest Service (fs.usda.gov)"],
      ["Back at the lodge", "Quiet rest time & clean room reset", "Old bed sheet/blanket, dog food in room fridge", "Alpine Lodge house policy"]
    ],
    caveatsTitle: "Pet-stay trade-offs & rules to keep in mind",
    caveats: [
      "Not every room at Alpine Lodge accepts pets—never book a standard non-pet room assuming a dog can be added at check-in; confirm a designated pet room before arriving.",
      "High-country mud, snow salt, and creek water are part of Tucker County trails; bring dedicated paw towels and a familiar crate or bed so the room stays tidy.",
      "Indoor dining and music venues in Davis and Thomas generally restrict pets to outdoor patios when weather permits—plan takeout back to the room on cold or rainy evenings."
    ],
    days: [
      {
        label: "Step 1: Lock In the Right Room Before Packing",
        items: [
          "Reserve a designated pet-friendly room directly and call 304-259-5245 during 3:00pm–8:00pm office hours if you have questions about current pet fees or multi-dog stays.",
          "Pack an extra towel stack, waste bags, leash, water bowl, familiar blanket, and refrigerated wet food or treats for your in-room fridge."
        ]
      },
      {
        label: "Step 2: Leashed Walks & Easy Rest Rhythm",
        items: [
          "Start with short leashed overlooks at Blackwater Falls State Park (~5 minutes) and quiet scenic pull-offs toward Canaan Valley (~15 minutes).",
          "Build midday downtime back at the room between walks and drives—especially for older dogs or after rocky trails—and always verify current park and patio pet rules before heading out."
        ]
      }
    ]
  }
];

export const faqGroups = [
  {
    title: "Booking",
    items: [
      {
        question: "How do I book a room at Alpine Lodge?",
        answer:
          "Use the Reserve Now button on this site to book directly through the current Cloudbeds reservation system."
      },
      {
        question: "Can I get an early check-in?",
        answer:
          "Alpine Lodge tries to accommodate early check-in requests when possible. Availability depends on the day of the week and current occupancy."
      },
      {
        question: "What are check-in and check-out times?",
        answer: "Check-in is at 4:00pm and check-out is at 11am."
      },
      {
        question: "What are the Alpine Lodge office hours?",
        answer: "The Alpine Lodge office is open from 3pm to 8pm."
      },
      {
        question: "What is your cancellation policy?",
        answer:
          "The cancellation policy is 24 hours, except for holiday weekends. Please confirm the current policy when booking."
      },
      {
        question: "Do you offer discounts for group bookings?",
        answer: "Yes. Please call Alpine Lodge to discuss group booking options."
      }
    ]
  },
  {
    title: "Rooms",
    items: [
      {
        question: "Do the rooms have refrigerators?",
        answer: "Yes. Rooms include a refrigerator, private bathroom, flat-screen TV, Wi-Fi, and DirecTV."
      },
      {
        question: "Do you have irons and ironing boards in the rooms?",
        answer: "Yes. Irons and ironing boards are available."
      },
      {
        question: "Is there an ice machine in the hotel?",
        answer: "Yes. Alpine Lodge has an ice machine."
      },
      {
        question: "Do you have laundry machines?",
        answer: "Yes. Laundry machines are available."
      },
      {
        question: "Do the rooms have coffee makers?",
        answer: "Coffee makers are available at the front desk."
      },
      {
        question: "Does the hotel have Wi-Fi?",
        answer: "Yes. Alpine Lodge offers free Wi-Fi for guests."
      },
      {
        question: "Is breakfast included?",
        answer: "Breakfast is not included at this time."
      },
      {
        question: "Do you allow smoking in the rooms?",
        answer: "No. Smoking is not allowed in the rooms."
      }
    ]
  },
  {
    title: "Pets",
    items: [
      {
        question: "Is the hotel pet friendly?",
        answer:
          "Yes. Alpine Lodge has designated pet-friendly rooms. Please book the right room type or call ahead to confirm availability."
      }
    ]
  },
  {
    title: "Area",
    items: [
      {
        question: "What is the Alpine Lodge address?",
        answer: "Alpine Lodge is located at 850 Sawmill Lane, Davis, WV 26260."
      },
      {
        question: "Is Alpine Lodge close to Blackwater Falls?",
        answer:
          "Yes. Alpine Lodge is in Davis, about 5 minutes from Blackwater Falls State Park."
      },
      {
        question: "How far is Alpine Lodge from the local ski areas?",
        answer:
          "The local ski areas are about 10 miles from Alpine Lodge. Drive times can vary with weather, traffic, and winter road conditions."
      },
      {
        question: "What type of activities are available on site and in the area?",
        answer:
          "Area activities include skiing, hiking, biking, golf, fishing, rafting, canoeing, and hunting."
      },
      {
        question: "Do you offer rental bikes?",
        answer:
          "No. Blackwater Bikes is directly across the street and offers a broad variety of bikes for rent."
      },
      {
        question: "Do you offer rental ski equipment?",
        answer:
          "No. Driftland Ski Shop is about 1/8 mile from the hotel, and both Canaan Valley and Timberline Mountain have rentals available."
      },
      {
        question: "Do you have tour guides that you recommend?",
        answer: "The front desk has a variety of local guides they can recommend."
      },
      {
        question: "What restaurants in the area do you recommend?",
        answer:
          "The front desk keeps current local restaurant recommendations and can help point you toward nearby options."
      },
      {
        question: "Is the Sawmill Restaurant open?",
        answer: "No. The Sawmill Restaurant is permanently closed."
      },
      {
        question: "Do you provide maps for hiking in the area?",
        answer:
          "Maps are available at the office. Alpine Lodge also recommends using hiking apps and checking current conditions before you go."
      }
    ]
  }
];

export const faqs = faqGroups.flatMap((group) => group.items);

const homepageFaqQuestions = [
  "How do I book a room at Alpine Lodge?",
  "Is the hotel pet friendly?",
  "Do the rooms have refrigerators?",
  "What are check-in and check-out times?"
];

export const homepageFaqs = homepageFaqQuestions
  .map((question) => faqs.find((faq) => faq.question === question))
  .filter(Boolean);

export const localNews = {
  intro:
    "Country Roads News is an independent newsletter covering Davis, Thomas, and the rest of Tucker County. Worth a follow if you visit often — and worth a skim before a winter trip.",
  items: [
    {
      name: "Davis Considers Partial Wintertime Downtown Parking Ban",
      href: "https://countryroads.substack.com/p/davis-considers-partial-wintertime",
      type: "Country Roads News · Aug 29, 2026"
    },
    {
      name: "Country Roads News",
      href: "https://countryroads.substack.com/",
      type: "Local newsletter · Subscribe free"
    }
  ]
};

export const partnerLinks = [
  {
    name: "Blackwater Falls State Park",
    href: "https://wvstateparks.com/parks/blackwater-falls-state-park/",
    type: "Official state park"
  },
  {
    name: "Canaan Valley Resort",
    href: "https://www.canaanresort.com/",
    type: "Resort activities"
  },
  {
    name: "Timberline Mountain",
    href: "https://www.timberlinemountain.com/",
    type: "Skiing and snowboarding"
  },
  {
    name: "White Grass",
    href: "https://whitegrass.com/",
    type: "Nordic skiing and cafe"
  },
  {
    name: "The Purple Fiddle",
    href: "https://purplefiddle.com/",
    type: "Music venue"
  },
  {
    name: "Tucker County CVB",
    href: "https://gettuckered.com/",
    type: "Visitor information"
  }
];

export const authoritativeGovLinks = [
  {
    name: "Monongahela National Forest (USDA Forest Service)",
    href: "https://www.fs.usda.gov/mnf",
    type: "Official .gov trails, Dolly Sods & leash rules"
  },
  {
    name: "National Weather Service — Davis / Tucker County",
    href: "https://www.weather.gov/pbz/",
    type: "Official .gov mountain weather & winter advisories"
  },
  {
    name: "West Virginia 511 Road Conditions (WVDOT)",
    href: "https://www.wv511.org/",
    type: "Official live WV-32 & mountain highway conditions"
  }
];

export function absoluteUrl(path = "") {
  return `${site.url}${path}`;
}

// The live site 308-redirects the apex host to www. Sitemap and robots must
// advertise that canonical host even when NEXT_PUBLIC_SITE_URL is the apex.
export function canonicalSiteUrl() {
  const fallback = "https://www.alpinelodgewva.com";
  try {
    const url = new URL(site.url);
    if (url.hostname === "alpinelodgewva.com") {
      url.hostname = "www.alpinelodgewva.com";
    }
    return url.origin;
  } catch {
    return fallback;
  }
}

export function canonicalUrl(path = "") {
  const origin = canonicalSiteUrl();
  if (!path) return origin;
  return `${origin}${path.startsWith("/") ? path : `/${path}`}`;
}

export function formattedAddress() {
  return `${site.address.street}, ${site.address.city}, ${site.address.state} ${site.address.postalCode}`;
}

export function mapUrl() {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(formattedAddress())}`;
}

export function phoneTelHref() {
  const digits = site.phone.replace(/\D/g, "");
  const withCountry = digits.length === 10 ? `1${digits}` : digits;
  return `tel:+${withCountry}`;
}

// The root layout appends "| Alpine Lodge". Titles that already name the
// lodge should be absolute so the suffix is not repeated.
export function pageTitle(title) {
  if (typeof title === "string" && title.includes("Alpine Lodge")) {
    return { absolute: title };
  }
  return title;
}

export function pageMetadata({ title, description, path, openGraph, robots }) {
  const metadata = {
    alternates: {
      canonical: canonicalUrl(path)
    }
  };

  if (title !== undefined) {
    metadata.title = typeof title === "string" ? pageTitle(title) : title;
  }
  if (description !== undefined) metadata.description = description;
  if (openGraph) metadata.openGraph = openGraph;
  if (robots) metadata.robots = robots;
  return metadata;
}

// Shared NAP and lodging facts. geo and numberOfRooms stay out until Jim
// supplies them; do not copy either from a third-party listing.
export function lodgingBusinessCore() {
  return {
    "@type": ["Hotel", "LodgingBusiness", "LocalBusiness"],
    "@id": `${canonicalSiteUrl()}/#hotel`,
    name: site.name,
    alternateName: "The Alpine Lodge",
    url: canonicalSiteUrl(),
    telephone: site.phone,
    email: site.email,
    image: canonicalUrl("/images/alpine-lodge-property.jpeg"),
    priceRange: "Rooms from $99 on select dates",
    checkinTime: "16:00",
    checkoutTime: "11:00",
    petsAllowed: "Designated pet-friendly rooms",
    hasMap: mapUrl(),
    areaServed: [
      { "@type": "City", name: "Davis, WV" },
      { "@type": "City", name: "Thomas, WV" },
      { "@type": "AdministrativeArea", name: "Tucker County, WV" },
      { "@type": "Place", name: "Blackwater Falls State Park" },
      { "@type": "Place", name: "Canaan Valley, WV" }
    ],
    knowsAbout: [
      "Davis, WV lodging",
      "Blackwater Falls State Park lodging",
      "Canaan Valley lodging",
      "Timberline Mountain ski lodging",
      "White Grass Nordic ski lodging",
      "Pet-friendly lodging in Davis, WV",
      "Contractor and crew lodging in Tucker County, WV",
      "Mountain biking basecamp near Blackwater Bikes"
    ],
    sameAs: [
      ...site.socials.map((social) => social.href),
      googleReviewsUrl,
      "https://wvtourism.com/company/alpine-lodge/"
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.state,
      postalCode: site.address.postalCode,
      addressCountry: "US"
    }
  };
}

export function lodgingJsonLd() {
  return {
    "@context": "https://schema.org",
    ...lodgingBusinessCore(),
    description:
      "Rooms from $99 on select dates in Davis, West Virginia near Blackwater Falls, Canaan Valley, Timberline Mountain, White Grass, Thomas, trails, skiing, food, and music.",
    makesOffer: {
      "@type": "Offer",
      name: "Rooms from $99 on select dates",
      description:
        "Rooms from $99 on select dates. Current rates and availability must be confirmed through direct booking.",
      price: "99",
      priceCurrency: "USD",
      url: site.bookingUrl
    },
    amenityFeature: amenities.map((name) => ({
      "@type": "LocationFeatureSpecification",
      name,
      value: true
    })),
    potentialAction: {
      "@type": "ReserveAction",
      target: site.bookingUrl
    }
  };
}
