/**
 * Photo slots.
 *
 * These are real photos supplied by the business. The source files were around
 * 800px on the long edge (phone/WhatsApp quality), so they are used at that size
 * rather than upscaled. Replace with higher-resolution originals when available.
 *
 * To use a different photo: put the file in /public/images, then update the slot
 * below. When a slot is null the drawn illustration is shown instead.
 */

export type Photo = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Photographer and licence, when the photo needs a credit. */
  credit?: string;
  /** Caption shown under an area photo, in place of the drawn scene's caption. */
  caption?: string;
  /** Name shown before the caption, when the photo shows something other than the drawn scene's landmark. */
  name?: string;
};

export type MediaSlot = "hero" | "residential" | "commercial" | "about" | "technician";

export const media: Record<MediaSlot, Photo | null> = {
  // The hero keeps the drawn cooling scene.
  hero: null,
  technician: {
    src: "/images/technician-rooftop-condenser-units.jpg",
    alt: "AC Solutions Dubai technician servicing outdoor condenser units on a Dubai rooftop",
    width: 800,
    height: 777,
  },
  residential: {
    src: "/images/wall-mounted-split-unit-dubai-home.jpg",
    alt: "Wall-mounted split air conditioner installed in a Dubai home",
    width: 800,
    height: 406,
  },
  commercial: {
    src: "/images/ac-control-panel-wiring-repair.jpg",
    alt: "Close-up of an air conditioning unit's control board and wiring during a repair",
    width: 800,
    height: 406,
  },
  about: {
    src: "/images/al-naveed-workshop-storefront-naif.jpg",
    alt: "The AC Solutions Dubai workshop and showroom front on 28C Street, Naif, Deira",
    width: 812,
    height: 499,
  },
};

/**
 * Article cover photos, keyed by post slug. When a slug has no entry here, `PostCover`
 * shows the drawn icon cover instead.
 */
export const postPhotos: Record<string, Photo> = {
  "ac-freezing-up-causes-and-fixes": {
    src: "/images/ac-freezing-outdoor-unit-ice.jpg",
    alt: "Air conditioner outdoor unit with frost and ice covering its copper pipes and coil, with the Dubai skyline behind",
    width: 1200,
    height: 670,
  },
  "reduce-ac-electricity-bill-dubai": {
    src: "/images/reduce-ac-electricity-bill-infographic.jpg",
    alt: "Infographic showing where air conditioning electricity goes in a Dubai home and the settings, habits and upkeep changes that cut the bill",
    width: 1200,
    height: 675,
  },
  "how-to-clean-ac-filters-properly": {
    src: "/images/how-to-clean-ac-filters-dirty-vs-clean.jpg",
    alt: "Side-by-side comparison of a dust-clogged AC filter and the same filter washed clean under a tap",
    width: 1200,
    height: 675,
  },
  "signs-ac-needs-professional-attention": {
    src: "/images/signs-ac-needs-professional-attention.jpg",
    alt: "Infographic listing seven signs an AC needs a technician: three safety signs to switch off for and four performance signs to repair soon",
    width: 1200,
    height: 675,
  },
  "split-ac-vs-central-ac-dubai": {
    src: "/images/split-ac-vs-central-ac-dubai.jpg",
    alt: "Three Dubai AC systems compared: split AC on a villa balcony, central ducted AC with rooftop unit, and district cooling fan coil unit in a high-rise",
    width: 1200,
    height: 675,
  },
  "why-is-my-ac-making-noise": {
    src: "/images/why-is-my-ac-making-noise.jpg",
    alt: "Guide to AC noises: clicks, buzzes, hisses, and bangs and clanks, with common causes and what to do for each",
    width: 1200,
    height: 675,
  },
  "ac-coil-cleaning-benefits": {
    src: "/images/ac-coil-cleaning-benefits.jpg",
    alt: "Comparison of a clean AC coil with efficient airflow and a dust-clogged coil that cools less and costs more to run",
    width: 1200,
    height: 675,
  },
  "prepare-ac-for-dubai-summer": {
    src: "/images/prepare-ac-for-dubai-summer.jpg",
    alt: "Pre-season checklist for getting an AC ready for a Dubai summer, split into DIY checks and jobs for a technician",
    width: 1200,
    height: 675,
  },
  "thermostat-problems-affecting-ac": {
    src: "/images/thermostat-problems-affecting-ac.jpg",
    alt: "Infographic comparing thermostat problems with a genuinely failing AC, and the checks that tell the two apart",
    width: 1200,
    height: 675,
  },
  "does-your-building-need-duct-cleaning": {
    src: "/images/does-your-building-need-duct-cleaning.jpg",
    alt: "Signs of dusty air ducts, such as clogged vents and dust on surfaces, next to a technician cleaning ductwork",
    width: 1200,
    height: 675,
  },
  "why-does-my-ac-smell-bad": {
    src: "/images/why-does-my-ac-smell-bad.jpg",
    alt: "Guide to AC smells: musty, burning, sewage and dusty odours, with the cause and fix for each",
    width: 1200,
    height: 675,
  },
  "what-counts-as-an-ac-emergency": {
    src: "/images/what-counts-as-an-ac-emergency.jpg",
    alt: "Guide to what counts as an AC emergency to call about now and what can wait until morning, set against the Dubai skyline",
    width: 1200,
    height: 675,
  },
  "installing-a-new-ac-what-to-expect": {
    src: "/images/installing-a-new-ac-what-to-expect.jpg",
    alt: "AC installation process in Dubai from site survey to handover, with questions to ask an installer before work starts",
    width: 1200,
    height: 675,
  },
  "what-affects-ac-repair-cost": {
    src: "/images/what-affects-ac-repair-cost.jpg",
    alt: "Technician testing an outdoor AC unit on a Dubai balcony, with the five factors that affect the cost of an AC repair",
    width: 1200,
    height: 675,
  },
  "are-ac-maintenance-contracts-worth-it": {
    src: "/images/are-ac-maintenance-contracts-worth-it.jpg",
    alt: "Technician servicing rooftop AC units in Dubai, with annual maintenance contracts compared against as-needed repairs",
    width: 1200,
    height: 675,
  },
};

/**
 * Real photos of each area's landmark, keyed by area slug. While a slug has no entry the page
 * and its thumbnail show the drawn landmark scene instead.
 *
 * To use a photo: save it in /public/images/areas/<slug>.jpg (around 1600px wide) and add an
 * entry here. Use only photos you own or that are licensed for this use, and add the credit
 * if the licence requires one.
 */
export const areaPhotos: Record<string, Photo> = {
  "damac-hills": {
    src: "/images/areas/damac-hills.jpg",
    alt: "Modern villas with rooftop terraces beside a golf course and palm trees in Damac Hills",
    width: 1600,
    height: 900,
    name: "Damac Hills",
    caption: "Artist's impression of villas beside the golf course in Damac Hills.",
  },
  "emirates-hills": {
    src: "/images/areas/emirates-hills.jpg",
    alt: "Aerial view of large villas with pools and gardens around a golf course at sunset in Emirates Hills",
    width: 1248,
    height: 832,
    name: "Emirates Hills",
    caption: "Large villas around a golf course in Emirates Hills.",
  },
  "dubai-creek-harbour": {
    src: "/images/areas/dubai-creek-harbour.jpg",
    alt: "Waterfront towers and a tall spire beside the creek and wetlands at dusk in Dubai Creek Harbour",
    width: 860,
    height: 400,
    name: "Dubai Creek Harbour",
    caption: "Artist's impression of Dubai Creek Harbour at dusk.",
  },
  "town-square": {
    src: "/images/areas/town-square.jpg",
    alt: "Modern white townhouses with balconies beside a landscaped park path in Town Square",
    width: 1600,
    height: 800,
    name: "Town Square",
    caption: "Artist's impression of townhouses beside a park in Town Square.",
  },
  "al-rashidiya": {
    src: "/images/areas/al-rashidiya.jpg",
    alt: "Two-storey beige villas with carports and a paved street lined with hedges in Al Rashidiya",
    width: 1412,
    height: 800,
    name: "Al Rashidiya",
    caption: "A residential street of villas in Al Rashidiya.",
  },
  "jumeirah-park": {
    src: "/images/areas/jumeirah-park.jpg",
    alt: "Yellow villas with red-tiled roofs and garages on a quiet street in Jumeirah Park",
    width: 1536,
    height: 1024,
    name: "Jumeirah Park",
    caption: "Villas on a quiet street in Jumeirah Park.",
  },
  "al-sufouh": {
    src: "/images/areas/al-sufouh.jpg",
    alt: "Beachfront towers behind palm gardens and a sandy beach along the Dubai coast near Al Sufouh",
    width: 1600,
    height: 1000,
    name: "Al Sufouh",
    caption: "Beachfront towers and palm gardens along the Dubai coast near Al Sufouh.",
  },
  "meydan": {
    src: "/images/areas/meydan.jpg",
    alt: "Dubai racecourse grandstand with its curved roof at sunset and the Downtown skyline in the distance",
    width: 1600,
    height: 900,
    name: "Meydan",
    caption: "The Meydan grandstand with the Downtown skyline behind.",
  },
  "al-barari": {
    src: "/images/areas/al-barari.jpg",
    alt: "White modern villas among dense trees and gardens beside a pond with a fountain in Al Barari",
    width: 768,
    height: 533,
    name: "Al Barari",
    caption: "Villas among gardens and water features in Al Barari.",
  },
  "jumeirah-islands": {
    src: "/images/areas/jumeirah-islands.jpg",
    alt: "Aerial view of villa clusters on small islands separated by lakes in Jumeirah Islands",
    width: 1600,
    height: 900,
    name: "Jumeirah Islands",
    caption: "Villa clusters on islands among lakes in Jumeirah Islands.",
  },
  "dubai-festival-city": {
    src: "/images/areas/dubai-festival-city.jpg",
    alt: "Dubai Festival City Mall and hotel towers beside Dubai Creek at dusk",
    width: 1600,
    height: 1066,
    name: "Dubai Festival City",
    caption: "Dubai Festival City Mall and the creek-side promenade at dusk.",
  },
  "al-mamzar": {
    src: "/images/areas/al-mamzar.jpg",
    alt: "Palm trees and a white sand beach with picnic shelters at Al Mamzar Beach Park",
    width: 1600,
    height: 1075,
    name: "Al Mamzar",
    caption: "The beach at Al Mamzar Beach Park.",
  },
  "al-mizhar": {
    src: "/images/areas/al-mizhar.jpg",
    alt: "Cream and pink villas with arched windows and tiled roofs along a quiet street",
    width: 1380,
    height: 1050,
    name: "Al Mizhar",
    caption: "Villas along a quiet street.",
  },
  "arjan": {
    src: "/images/areas/arjan.jpg",
    alt: "Aerial view of low-rise apartment blocks around a fountain roundabout and tree-lined avenue with towers behind",
    width: 1600,
    height: 1067,
    name: "Arjan",
    caption: "Apartment blocks and a tree-lined avenue seen from above.",
  },
  "jebel-ali": {
    src: "/images/areas/jebel-ali.jpg",
    alt: "Aerial view of container stacks and yellow quay cranes at the Jebel Ali port",
    width: 1600,
    height: 900,
    name: "Jebel Ali",
    caption: "Container yards and quay cranes at the Jebel Ali port.",
  },
  "port-saeed": {
    src: "/images/areas/port-saeed.jpg",
    alt: "Traditional wooden dhows and abra boats on Dubai Creek in front of the Deira twin towers",
    width: 1600,
    height: 1066,
    name: "Port Saeed",
    caption: "Dhows and abras on Dubai Creek with the Deira towers behind.",
  },
  "al-jaddaf": {
    src: "/images/areas/al-jaddaf.jpg",
    alt: "Row of tall apartment towers along a waterfront walkway and cycle track in Al Jaddaf",
    width: 1400,
    height: 1000,
    name: "Al Jaddaf",
    caption: "Apartment towers along the waterfront in Al Jaddaf.",
  },
  "dubai-production-city": {
    src: "/images/areas/dubai-production-city.jpg",
    alt: "Row of tall sand-coloured apartment towers beside a calm waterfront in Dubai Production City",
    width: 1024,
    height: 683,
    name: "Dubai Production City",
    caption: "Apartment towers beside the waterfront in Dubai Production City.",
  },
  "al-garhoud": {
    src: "/images/areas/al-garhoud.jpg",
    alt: "Cream two-storey villas with arched balconies and covered parking along a paved street in Al Garhoud",
    width: 1412,
    height: 800,
    name: "Al Garhoud",
    caption: "A paved street of villas with covered parking in Al Garhoud.",
  },
  "oud-metha": {
    src: "/images/areas/oud-metha.jpg",
    alt: "Cream apartment buildings with balconies and ground-floor shops behind palm trees, flower beds and a fountain in Oud Metha",
    width: 1536,
    height: 1024,
    name: "Oud Metha",
    caption: "Artist's impression of apartment buildings with ground-floor shops in Oud Metha.",
  },
  "dubai-silicon-oasis": {
    src: "/images/areas/dubai-silicon-oasis.jpg",
    alt: "The Silicon Oasis Headquarters building with its crown-shaped top among palm trees in Dubai Silicon Oasis",
    width: 1200,
    height: 627,
    name: "Dubai Silicon Oasis",
    caption: "The Silicon Oasis Headquarters building in Dubai Silicon Oasis.",
  },
  "dubai-sports-city": {
    src: "/images/areas/dubai-sports-city.jpg",
    alt: "Aerial view at dusk of stadiums and apartment towers in Dubai Sports City",
    width: 1024,
    height: 1024,
    name: "Dubai Sports City",
    caption: "Stadiums and apartment towers in Dubai Sports City.",
  },
  "al-furjan": {
    src: "/images/areas/al-furjan.jpg",
    alt: "Cream villas with arched windows and tiled roofs behind flowering bougainvillea beds in Al Furjan",
    width: 1600,
    height: 900,
    name: "Al Furjan",
    caption: "Villas and flowering gardens in Al Furjan.",
  },
  "dubai-investments-park": {
    src: "/images/areas/dubai-investments-park.jpg",
    alt: "Low-rise apartment buildings with balconies along a cobbled street in Green Community, Dubai Investments Park",
    width: 1600,
    height: 1067,
    name: "Dubai Investments Park",
    caption: "Apartment buildings along a quiet street in Dubai Investments Park.",
  },
  "discovery-gardens": {
    src: "/images/areas/discovery-gardens.jpg",
    alt: "Colourful Mediterranean-style apartment buildings around a courtyard with date palms in Discovery Gardens",
    width: 1200,
    height: 900,
    name: "Discovery Gardens",
    caption: "Colourful apartment buildings around a courtyard in Discovery Gardens.",
  },
  "al-warqa": {
    src: "/images/areas/al-warqa.jpg",
    alt: "Rows of mid-rise apartment buildings beside a paved promenade with flower beds and trees in Al Warqa",
    width: 1504,
    height: 1000,
    name: "Al Warqa",
    caption: "A paved promenade beside apartment buildings in Al Warqa.",
  },
  "the-greens": {
    src: "/images/areas/the-greens.jpg",
    alt: "Apartment towers and low-rise buildings reflected in a calm canal with palm trees in The Greens and The Views",
    width: 1600,
    height: 1199,
    name: "The Greens",
    caption: "A canal between apartment buildings in The Greens and The Views.",
  },
  "the-springs": {
    src: "/images/areas/the-springs.jpg",
    alt: "Row of peach-coloured townhouses beside a lake at sunset in The Springs",
    width: 1000,
    height: 660,
    name: "The Springs",
    caption: "Townhouses beside a lake in The Springs.",
  },
  "motor-city": {
    src: "/images/areas/motor-city.jpg",
    alt: "Yellow Mediterranean-style townhouses along a wide street with street lamps in Motor City",
    width: 1536,
    height: 1024,
    name: "Motor City",
    caption: "A street of townhouses in Motor City.",
  },
  "al-qusais": {
    src: "/images/areas/al-qusais.jpg",
    alt: "Aerial view of rows of warehouse units and roads with the Dubai skyline in the distance near Al Qusais",
    width: 1589,
    height: 1000,
    name: "Al Qusais",
    caption: "Warehouse units and roads in the Al Qusais area.",
  },
  "international-city": {
    src: "/images/areas/international-city.jpg",
    alt: "Low-rise apartment clusters around a roundabout garden in International City",
    width: 1600,
    height: 1019,
    name: "International City",
    caption: "Apartment clusters and a roundabout garden in International City.",
  },
  "dubai-hills-estate": {
    src: "/images/areas/dubai-hills-estate.jpg",
    alt: "Apartment buildings around a green park in Dubai Hills Estate with the city skyline behind",
    width: 668,
    height: 452,
    name: "Dubai Hills Estate",
    caption: "A green park among apartment buildings in Dubai Hills Estate.",
  },
  "al-nahda": {
    src: "/images/areas/al-nahda.jpg",
    alt: "Apartment towers at dusk with lit windows and busy roads in the Al Nahda area",
    width: 1600,
    height: 1066,
    name: "Al Nahda",
    caption: "Apartment towers at dusk in the Al Nahda area.",
  },
  "arabian-ranches": {
    src: "/images/areas/arabian-ranches.jpg",
    alt: "Tree-lined street of Spanish-style villas with palms and flowering shrubs in Arabian Ranches",
    width: 1536,
    height: 1024,
    name: "Arabian Ranches",
    caption: "A tree-lined villa street in Arabian Ranches.",
  },
  "barsha-heights": {
    src: "/images/areas/barsha-heights.jpg",
    alt: "Towers and a roundabout in Barsha Heights, with the twin Dubai Internet City towers beyond",
    width: 1600,
    height: 900,
    name: "Barsha Heights",
    caption: "Towers around a roundabout in Barsha Heights.",
  },
  satwa: {
    src: "/images/areas/satwa.jpg",
    alt: "Satwa Street with orange and yellow bunting hung across the road above shops and traffic",
    width: 1600,
    height: 1200,
    name: "Satwa",
    caption: "Satwa Street, with shops, traffic and colourful bunting overhead.",
  },
  "al-quoz": {
    src: "/images/areas/al-quoz.jpg",
    alt: "Warehouse roofs in Al Quoz with the Dubai skyline and Burj Khalifa far in the distance",
    width: 1600,
    height: 1024,
    name: "Al Quoz",
    caption: "Warehouse roofs in Al Quoz, with the city skyline behind.",
  },
  "bur-dubai": {
    src: "/images/areas/bur-dubai.jpg",
    alt: "Sand-coloured lane in old Bur Dubai with a wind tower behind traditional walls",
    width: 1500,
    height: 836,
    name: "Bur Dubai",
    caption: "A heritage lane with a wind tower in old Bur Dubai.",
  },
  karama: {
    src: "/images/areas/karama.jpg",
    alt: "Al Karama street with a road sign, low-rise apartment blocks and ground-floor shops",
    width: 1600,
    height: 1067,
    name: "Karama",
    caption: "A street in Karama, with low-rise blocks and shops at street level.",
  },
  mirdif: {
    src: "/images/areas/mirdif.jpg",
    alt: "Quiet street of two-storey villas with terracotta roofs and gardens in Mirdif",
    width: 1440,
    height: 900,
    name: "Mirdif",
    caption: "A quiet villa street in Mirdif.",
  },
  "business-bay": {
    src: "/images/areas/business-bay.jpg",
    alt: "Towers along the Dubai Canal in Business Bay, with Burj Khalifa rising in the distance",
    width: 1200,
    height: 803,
    caption: "Business Bay towers along the Dubai Canal, with Burj Khalifa in the distance.",
  },
  naif: {
    src: "/images/areas/naif.jpg",
    alt: "Entrance to Naif Market in Deira, with arched walkways, shops and Arabic and English signage",
    width: 1280,
    height: 720,
    name: "Naif Market",
    caption: "The Naif Market entrance, one of the best-known buildings in Naif.",
  },
  "palm-jumeirah": {
    src: "/images/areas/palm-jumeirah.jpg",
    alt: "Aerial view of Palm Jumeirah, with the fronds, the trunk and the crescent surrounded by blue sea",
    width: 820,
    height: 497,
    name: "Palm Jumeirah",
    caption: "Aerial view of the island: the trunk, the fronds and the crescent.",
  },
  jumeirah: {
    src: "/images/areas/jumeirah.jpg",
    alt: "Burj Al Arab seen from a Jumeirah beach with sand, sea and rows of umbrellas",
    width: 800,
    height: 599,
    caption: "Burj Al Arab seen from the beach at Jumeirah.",
  },
  "al-barsha": {
    src: "/images/areas/al-barsha.jpg",
    alt: "The indoor snow slope and chairlifts at Ski Dubai inside Mall of the Emirates",
    width: 1040,
    height: 580,
    caption: "The indoor snow slope at Ski Dubai, inside Mall of the Emirates.",
  },
  jlt: {
    src: "/images/areas/jlt.jpg",
    alt: "Towers around a lake in Jumeirah Lakes Towers, with Almas Tower in the centre",
    width: 1500,
    height: 1000,
    caption: "Towers around a JLT lake, with Almas Tower in the middle.",
  },
  jvc: {
    src: "/images/areas/jvc.jpg",
    alt: "Aerial view of the circular park and ring of white villas in Jumeirah Village Circle, with towers behind",
    width: 960,
    height: 640,
    caption: "Aerial view of a circle of villas around a park in Jumeirah Village Circle.",
  },
  deira: {
    src: "/images/areas/deira.jpg",
    alt: "Wooden abra boats and dhows on Dubai Creek in Deira, with old buildings and a minaret behind",
    width: 1800,
    height: 1200,
    caption: "Abras and dhows on Dubai Creek, Deira.",
  },
  "downtown-dubai": {
    src: "/images/areas/downtown-dubai.jpg",
    alt: "Burj Khalifa rising above the apartment towers and low-rise buildings of Downtown Dubai",
    width: 1200,
    height: 901,
    caption: "Burj Khalifa and the apartment towers of Downtown Dubai.",
  },
  "dubai-marina": {
    src: "/images/areas/dubai-marina.jpg",
    alt: "Glass towers rising above the water at Dubai Marina, with yachts moored along the right bank",
    width: 1200,
    height: 627,
    caption: "Towers rising from the water at Dubai Marina, with yachts moored alongside.",
  },
};
