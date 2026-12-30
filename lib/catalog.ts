export type Category = 'stay' | 'work' | 'experience';
export type Listing = {
  id: string; category: Category; title: string; location: string; property: string;
  description: string; images: string[]; guests: number; bedrooms: number;
  price: string; features: string[]; tags: string[]; published: boolean; note: string; inquiryOnly?: boolean; duration?: string; bookingUrl?: string; translations?: Partial<Record<"vi"|"ko"|"fr"|"ru"|"zh", {title?:string;description?:string;features?:string[];note?:string}>>;
};
export type Content = {
  catalogRevision?: 2 | 3 | 4 | 5 | 6 | 7 | 8;
  heroTitle: string; heroSubtitle: string; heroImage: string; intro: string;
  hotline: string; whatsapp: string; zalo: string; instagram: string; facebook: string; tiktok: string;
  memberOffer?: string;
  listings: Listing[];
};
const saltwalkCover = "/media/saltwalk-bedroom-cover.webp";
const joyonTours: Listing[] = [
  {
    "id": "gyg-1165977",
    "category": "experience",
    "title": "Hoi An Countryside Craft Villages Bike Tour | Joyful & Safe",
    "location": "Hoi An",
    "property": "Jexperience",
    "description": "Cycle easy countryside lanes past rice paddies, rivers and village homes. Meet local craftspeople and discover mat weaving, woodworking, noodle making and ancestral temples with a local guide.",
    "images": [
      "https://cdn.getyourguide.com/image/format%3Dauto%2Cfit%3Dcrop%2Cgravity%3Dauto%2Cquality%3D60%2Cwidth%3D395%2Cheight%3D400%2Cdpr%3D2/tour_img/bc899576df006eddfdbe3e564ab525dcb5b938b184eeb587c6e6075eb67524c4.jpeg",
      "https://cdn.getyourguide.com/image/format%3Dauto%2Cfit%3Dcrop%2Cgravity%3Dauto%2Cquality%3D60%2Cwidth%3D195%2Cheight%3D195%2Cdpr%3D2/tour_img/a295b80c1a34a881b951e69c7b220f61f53c23cad8b2afd12aa54d21790093f3.jpeg"
    ],
    "guests": 15,
    "bedrooms": 0,
    "price": "From $28 / person",
    "features": [
      "Approximately 10 km of mostly flat cycling",
      "Bicycle and helmet",
      "English-speaking guide",
      "Hotel pickup and drop-off",
      "Small group, up to 15"
    ],
    "tags": [
      "Outdoor & nature",
      "Culture",
      "Food & craft"
    ],
    "published": true,
    "note": "Listed starting price is a GetYourGuide reference; confirm final price, dates and inclusions on the booking page.",
    "duration": "4 hours",
    "bookingUrl": "https://www.getyourguide.com/hoi-an-l831/hidden-craft-villages-hoi-an-countryside-bike-experience-t1165977/"
  },
  {
    "id": "gyg-1164089",
    "category": "experience",
    "title": "Hoi An Lantern Alley Food & Story Walk | Joyful & Safe Night",
    "location": "Hoi An",
    "property": "Jexperience",
    "description": "Explore Hoi An after dark with a local guide, stopping at family-run eateries and the night market. Sample more than eight dishes, enjoy local tea, and set a lantern afloat on the Hoai River.",
    "images": [
      "/media/joyon-lantern-food.jpg"
    ],
    "guests": 15,
    "bedrooms": 0,
    "price": "From $28 / person",
    "features": [
      "8+ local dishes and drinks",
      "English-speaking guide",
      "Lantern release",
      "One-way pickup",
      "Small group, up to 15"
    ],
    "tags": [
      "Food & craft",
      "Culture",
      "Night experiences"
    ],
    "published": true,
    "note": "Listed starting price is a GetYourGuide reference; confirm final price, dates and inclusions on the booking page.",
    "duration": "3 hours",
    "bookingUrl": "https://www.getyourguide.com/hoi-an-l831/hoi-an-lantern-alley-food-story-walk-t1164089/"
  },
  {
    "id": "gyg-1203012",
    "category": "experience",
    "title": "Tra Que – World’s Best Village Tour | Joyful & Safe",
    "location": "Hoi An",
    "property": "Jexperience",
    "description": "Meet the farmers of Tra Que, try traditional gardening and taste local produce. Discover Chuc Thanh Pagoda, the Nguyen Van Dien tomb and the creative Cui Lu workshop that gives reclaimed flood-damaged wood a second life.",
    "images": [
      "https://cdn.getyourguide.com/image/format%3Dauto%2Cfit%3Dcrop%2Cgravity%3Dauto%2Cquality%3D60%2Cwidth%3D620%2Cheight%3D400%2Cdpr%3D1/tour_img/047b141cdf8599ebc96e874cd243fc69694b25c61ed5854cf5632a6137ed8a05.jpg",
      "https://cdn.getyourguide.com/image/format%3Dauto%2Cfit%3Dcrop%2Cgravity%3Dauto%2Cquality%3D60%2Cwidth%3D300%2Cheight%3D400%2Cdpr%3D1/tour_img/f6935b905c32a6a78975c6b87132052f971df1f391074cd1a09c9a3591194390.jpg",
      "https://cdn.getyourguide.com/image/format%3Dauto%2Cfit%3Dcrop%2Cgravity%3Dauto%2Cquality%3D60%2Cwidth%3D300%2Cheight%3D195%2Cdpr%3D1/tour_img/1b601bd7af32c213daf42a0086430b93835b0d8cdf9ac985ac0ba5bf4952071e.jpg",
      "https://cdn.getyourguide.com/image/format%3Dauto%2Cfit%3Dcrop%2Cgravity%3Dauto%2Cquality%3D60%2Cwidth%3D300%2Cheight%3D195%2Cdpr%3D1/tour_img/49d85f450f728d2758d1961256776fe2950cecb5df5643f2fffa575e8d47b5d5.jpg"
    ],
    "guests": 15,
    "bedrooms": 0,
    "price": "From $40 / person",
    "features": [
      "Farming tools and activities",
      "Food and drinks",
      "Pagoda and heritage visits",
      "Reclaimed-wood workshop",
      "English-speaking guide",
      "Small group, up to 15"
    ],
    "tags": [
      "Outdoor & nature",
      "Culture",
      "Food & craft"
    ],
    "published": true,
    "note": "Listed starting price is a GetYourGuide reference; confirm final price, dates and inclusions on the booking page.",
    "duration": "3.5 hours",
    "bookingUrl": "https://www.getyourguide.com/hoi-an-l831/hoi-an-tra-que-village-tour-with-farming-food-t1203012/"
  },
  {
    "id": "gyg-1179552",
    "category": "experience",
    "title": "Intimate Walking Tour of Hoi An Ancient Town | Joyful & Safe",
    "location": "Hoi An",
    "property": "Jexperience",
    "description": "Discover the architecture, customs and stories of Hoi An's old streets on a guided walk. Visit historic houses, the Japanese Bridge and assembly halls, pause for tea and explore a handmade card craft.",
    "images": [
      "https://cdn.getyourguide.com/image/format%3Dauto%2Cfit%3Dcrop%2Cgravity%3Dauto%2Cquality%3D60%2Cwidth%3D620%2Cheight%3D400%2Cdpr%3D1/tour_img/6b37da9d11cfba553ee28b97e9a6341f3d575b199ce0a2b6d79c324798d69337.jpg",
      "https://cdn.getyourguide.com/image/format%3Dauto%2Cfit%3Dcrop%2Cgravity%3Dauto%2Cquality%3D60%2Cwidth%3D300%2Cheight%3D400%2Cdpr%3D1/tour_img/42dfe8ea98d7304c63868af0b9ae74af3534e288aec05f7ec50e845e5a24d6f8.jpg",
      "https://cdn.getyourguide.com/image/format%3Dauto%2Cfit%3Dcrop%2Cgravity%3Dauto%2Cquality%3D60%2Cwidth%3D300%2Cheight%3D195%2Cdpr%3D1/tour_img/fad84334ffc3df176468e8dbb0cc65659fe906f7c4f36fb64f5ec6dc95295ce0.jpeg",
      "https://cdn.getyourguide.com/image/format%3Dauto%2Cfit%3Dcrop%2Cgravity%3Dauto%2Cquality%3D60%2Cwidth%3D300%2Cheight%3D195%2Cdpr%3D1/tour_img/c2e2c8907ba531bfb7619da044ee04fadf94471995ebd18e9cb77d9d93ec7459.jpg"
    ],
    "guests": 15,
    "bedrooms": 0,
    "price": "From $28 / person",
    "features": [
      "English-speaking guide",
      "Entrance tickets to major attractions",
      "Tea or refreshment",
      "Local craft discovery",
      "Small group, up to 15"
    ],
    "tags": [
      "Culture",
      "Food & craft"
    ],
    "published": true,
    "note": "Listed starting price is a GetYourGuide reference; confirm final price, dates and inclusions on the booking page.",
    "duration": "3.5 hours",
    "bookingUrl": "https://www.getyourguide.com/hoi-an-l831/hoi-an-culture-architecture-walking-tour-t1179552/"
  },
  {
    "id": "gyg-1201434",
    "category": "experience",
    "title": "Lantern-Making Class & River Ritual | Joyful & Safe Night",
    "location": "Hoi An",
    "property": "Jexperience",
    "description": "Make a lantern with a local artisan, discover Vietnamese heritage, savour Cao Lau and relax over fresh juice by the river. Finish the evening with a boat ride and a floating candle lantern.",
    "images": [
      "/media/hoian.webp"
    ],
    "guests": 15,
    "bedrooms": 0,
    "price": "From $33 / person",
    "features": [
      "Lantern workshop and materials",
      "Cao Lau dinner",
      "Riverside fresh juice",
      "Boat ride and candle lantern",
      "English-speaking host",
      "Small group, up to 15"
    ],
    "tags": [
      "Food & craft",
      "Culture",
      "Night experiences"
    ],
    "published": true,
    "note": "Illustrative Hoi An destination image; see the booking page for the actual tour gallery. Listed starting price is a GetYourGuide reference; confirm final price, dates and inclusions on the booking page.",
    "duration": "3 hours",
    "bookingUrl": "https://www.getyourguide.com/hoi-an-l831/lantern-making-class-river-ritual-joyful-safe-night-t1201434/"
  },
  {
    "id": "gyg-1206466",
    "category": "experience",
    "title": "Thanh Ha: 500-Year Pottery Village by River | Joyful & Safe",
    "location": "Hoi An",
    "property": "Jexperience",
    "description": "Travel to Thanh Ha by boat or car, meet local potters, shape a bowl or cup on a traditional wheel and create colourful folk-art figures. Explore the Pottery Museum and Terracotta Park with your guide.",
    "images": [
      "/media/joyon-thanh-ha-destination.jpg"
    ],
    "guests": 1,
    "bedrooms": 0,
    "price": "From $48 / person",
    "features": [
      "Transport to and from Thanh Ha",
      "Pottery-wheel experience",
      "Folk-art materials",
      "Entrance tickets",
      "English-speaking guide"
    ],
    "tags": [
      "Food & craft",
      "Culture"
    ],
    "published": true,
    "note": "Destination photo: Hoi An World Heritage (Thanh Ha Pottery Village); not an actual tour photo. Confirm group size on GetYourGuide. Listed starting price is a GetYourGuide reference; confirm final price, dates and inclusions on the booking page.",
    "duration": "4 hours",
    "bookingUrl": "https://www.getyourguide.com/thanh-ha-pottery-village-l125353/hoi-an-pottery-folk-art-workshop-at-thanh-ha-village-t1206466/"
  },
  {
    "id": "gyg-1244204",
    "category": "experience",
    "title": "Hoi An: Farm, Coffee, and Lantern-Making Tour",
    "location": "Hoi An",
    "property": "Jexperience",
    "description": "Spend a hands-on morning in the countryside: learn how bean sprouts grow, experience rural duck farming, discover Vietnamese phin coffee and make your own Hoi An lantern. The advertised itinerary also includes a water buffalo experience.",
    "images": [
      "https://cdn.getyourguide.com/image/format%3Dauto%2Cfit%3Dcrop%2Cgravity%3Dauto%2Cquality%3D60%2Cwidth%3D395%2Cheight%3D400%2Cdpr%3D2/tour_img/4416963a07a2961c1b47b507cf9aff1ff702f22e2a4bdcb6666504fa9391c636.jpg",
      "https://cdn.getyourguide.com/image/format%3Dauto%2Cfit%3Dcrop%2Cgravity%3Dauto%2Cquality%3D60%2Cwidth%3D195%2Cheight%3D195%2Cdpr%3D2/tour_img/cc71905e62f37c4c0edf5a39dedf249b540c51fe33340e80450306f619930f56.jpg"
    ],
    "guests": 15,
    "bedrooms": 0,
    "price": "From $40 / person",
    "features": [
      "Lantern workshop and materials",
      "Vietnamese coffee class",
      "Farm activities",
      "Water buffalo experience",
      "English-speaking guide",
      "Small group, up to 15"
    ],
    "tags": [
      "Food & craft",
      "Outdoor & nature",
      "Culture"
    ],
    "published": true,
    "note": "Listed starting price is a GetYourGuide reference; confirm final price, dates and inclusions on the booking page.",
    "duration": "3.5 hours",
    "bookingUrl": "https://www.getyourguide.com/hoi-an-l831/hoi-an-farm-coffee-and-lantern-making-tour-t1244204/"
  }
];
export const initialContent: Content = {
  catalogRevision: 8,
  heroTitle: "Make yourself\nat home",
  heroSubtitle: "Thoughtful apartments, flexible workdays and authentic local experiences. Stay a little longer in Vietnam.",
  heroImage: saltwalkCover,
  intro: "A place to settle in, a community to connect with and a new city to call your own",
  hotline: "0961932532", whatsapp: "84961932532", zalo: "0961932532",
  instagram: "https://www.instagram.com/jlivinvn/",
  facebook: "https://web.facebook.com/JLivinvn",
  tiktok: "https://www.tiktok.com/@jlivin.com",
  listings: [
    {id:"dn7-balcony", category:"stay", title:"One-bedroom Apartment with Balcony", location:"Da Nang", property:"Jlivin · My Khe Beach", description:"Ease into a slower rhythm in An Thuong. A separate bedroom, living area, kitchen and balcony offer room to unwind after a day at the beach or working remotely.", images:[saltwalkCover,"/media/balcony.webp","/media/living.webp","/media/kitchen.webp","/media/bedroom.webp"], guests: 3, bedrooms:1, price:"", features:["Private kitchen","Separate living area","Balcony","Air conditioning"],tags:["Near the beach","Balcony","Weekly stays"],published:true,note:"DN7 • 133 Ba Huyen Thanh Quan. Confirm exact unit and occupancy with our team."},
    {id:"dn7-one-bed", category:"stay", title:"One-bedroom Apartment with Window", location:"Da Nang", property:"Jlivin · My Khe Beach", description:"A comfortable one-bedroom apartment for travellers who want the flexibility of their own space. Make breakfast, explore the neighbourhood and return to your own little home.", images:["/media/bedroom.webp","/media/living.webp","/media/kitchen.webp"], guests:2, bedrooms:1, price:"",features:["Private kitchen","Air conditioning","Living area"],tags:["Near the beach","Weekly stays"],published:true,note:"DN7 • Representative apartment photography. Exact layout and features vary by unit."},
    {id:"dn1-deluxe-double",category:"stay",title:"Deluxe Double Room",location:"Da Nang",property:"Jlivin · An Thuong",description:"A welcoming hotel room with a queen bed in An Thuong. Unwind in comfort after exploring Da Nang.",images:["/media/dn1-deluxe-double.webp","/media/dn1-deluxe-double-plan.webp"],guests:2,bedrooms:1,price:"",features:["Queen bed","Private bathroom","Air conditioning","Free Wi-Fi"],tags:["Near the beach"],published:true,note:"DN1 • 03 An Thuong 32. Room photos from the An Thuong Living Agoda gallery. Confirm exact room and availability with our team."},
    {id:"dn1-family-suite-bathtub",category:"stay",title:"Family Suite with Bathtub",location:"Da Nang",property:"Jlivin · An Thuong",description:"A family suite in An Thuong with two double beds and a bathtub for relaxing after a day by the beach.",images:["/media/dn1-family-suite-1.webp","/media/dn1-family-suite-2.webp"],guests:4,bedrooms:1,price:"",features:["Two double beds","Bathtub","Private bathroom","Air conditioning","Free Wi-Fi"],tags:["Near the beach","For families"],published:true,note:"DN1 • 03 An Thuong 32. Room photos from the An Thuong Living Agoda gallery. Confirm exact room and availability with our team."},
    {id:"ha8-an-bang",category:"stay",title:"Terrace Studio",location:"Hoi An",property:"Jlivin · An Bang Beach",description:"A warm, colourful studio with a private terrace and kitchenette. Take your time over coffee before heading out to explore An Bang Beach and Hoi An.",images:["/media/ha8-terrace-1.jpg","/media/ha8-terrace-2.jpg","/media/ha8-terrace-3.jpg","/media/ha8-terrace-4.jpg"],guests:2,bedrooms:0,price:"",features:["Terrace","Kitchenette","Air conditioning"],tags:["Near the beach","Weekly stays"],published:true,note:"HA8 • Photos from La Alba Beach Villa. Confirm exact unit and availability with our team."},
    {id:"ha8-balcony-studio",category:"stay",title:"Balcony Studio",location:"Hoi An",property:"Jlivin · An Bang Beach",description:"A relaxed studio with a balcony and kitchenette, perfect for a coastal getaway or a longer stay in Hoi An.",images:["/media/ha8-balcony-1.jpg","/media/ha8-balcony-2.jpg","/media/ha8-balcony-3.jpg"],guests:2,bedrooms:0,price:"",features:["Balcony","Kitchenette","Air conditioning"],tags:["Near the beach","Balcony","Weekly stays"],published:true,note:"HA8 • Photos from La Alba Beach Villa. Confirm exact unit and availability with our team."},
    {id:"ha8-balcony-family-studio",category:"stay",title:"Balcony Family Studio",location:"Hoi An",property:"Jlivin · An Bang Beach",description:"A spacious family studio with a balcony and flexible space to unwind together after a day by the beach.",images:["/media/ha8-family-1.jpg","/media/ha8-family-2.jpg","/media/ha8-family-3.jpg","/media/ha8-family-4.jpg","/media/ha8-family-5.jpg"],guests:4,bedrooms:0,price:"",features:["Balcony","Family studio","Air conditioning"],tags:["Near the beach","Balcony","For families","Weekly stays"],published:true,note:"HA8 • Representative family studio photos from La Alba Beach Villa’s family/duplex studio album. Please confirm the exact layout with our team."},
    {id:"hcm-airport",category:"stay",title:"One-bedroom Apartment with City View",location:"Ho Chi Minh City",property:"Jlivin · Airport",description:"A one-bedroom apartment with a city-view balcony near Tan Son Nhat Airport. Enjoy your own kitchen and living space while exploring Ho Chi Minh City.",images:["/media/airport-city-1.jpg","/media/airport-city-2.jpg","/media/airport-shared-1.jpg","/media/airport-shared-2.jpg"],guests:2,bedrooms:1,price:"",features:["City view","Balcony","Separate bedroom","Private kitchen","Air conditioning"],tags:["Balcony","Weekly stays"],published:true,note:"18E Cong Hoa • City view cover photo and representative property/amenity photos from S LIVIN Airport Apartment. Confirm exact layout and amenities with our team."},
    {id:"hcm-airport-pool",category:"stay",title:"One-bedroom Apartment with Pool View",location:"Ho Chi Minh City",property:"Jlivin · Airport",description:"A one-bedroom apartment with a pool-view balcony, kitchen and living space near Tan Son Nhat Airport. A comfortable base for a short trip or extended stay.",images:["/media/airport-pool-1.jpg","/media/airport-pool-2.jpg","/media/airport-pool-3.jpg","/media/airport-pool-4.jpg","/media/airport-pool-5.jpg"],guests:2,bedrooms:1,price:"",features:["Pool view","Balcony","Separate bedroom","Private kitchen","Air conditioning"],tags:["Balcony","Weekly stays"],published:true,note:"18E Cong Hoa • Representative photos from the S LIVIN Airport Apartment property gallery, including the shared pool. Please confirm the exact unit, view and amenities with our team."},
    {id:"jwork",category:"work",title:"Coworking & coffee",location:"Da Nang",property:"Jwork",description:"A planned coworking space with shared desks and a coffee, tea and water counter for focused work and community. Coming soon.",images:["/media/jwork-coworking-concept.webp"],guests:20,bedrooms:0,price:"",features:["Coworking concept","Coffee, tea & water","Community"],tags:["Work remotely"],published:true,note:"Coming soon • Concept illustration, not an actual operating workspace. Contact us for launch updates."},
    ...joyonTours
  ]
};
export const brand = {stay:"Jlivin",work:"Jwork",experience:"Jexperience"};

// Standardize the brand spelling in editable copy without touching URLs or media.
const capitalizeBrand = (value: string) => value
  .replace(/\bjlivin\b/gi, "Jlivin")
  .replace(/Operated by JoyOn Signature(?: Tour Company)?\.\s*/gi, "")
  .replace(/,\s*operated by JoyOn Signature(?: Tour Company)?/gi, "")
  .replace(/Do JoyOn Signature tổ chức\.\s*/gi, "")
  .replace(/JoyOn Signature 운영\.\s*/gi, "")
  .replace(/Organisé par JoyOn Signature\.\s*/gi, "")
  .replace(/Организатор JoyOn Signature\.\s*/gi, "")
  .replace(/由\s*JoyOn Signature\s*运营。\s*/gi, "")
  .replace(/not a JoyOn tour photo/gi, "not an actual tour photo")
  .replace(/\s*[·•|–-]\s*JoyOn Signature(?: Tour Company)?/gi, "")
  .replace(/JoyOn Signature(?: Tour Company)?/gi, "")
  .trim();
// Saved content may still point at the heavy PNGs; serve their WebP versions instead.
const lightImage = (url: string) => url.replace(/^\/media\/(hoian|living|balcony|bedroom)\.png$/, "/media/$1.webp");
// Content saved before these defaults were reworded still carries the old text.
const reworded: Record<string,string> = {
  "Make yourself\nat home.": "Make yourself\nat home",
  "A place to settle in. A community to connect with. A new city to call your own.": "A place to settle in, a community to connect with and a new city to call your own",
};
const currentCopy = (value: string) => reworded[value] ?? value;
function capitalizeCatalog(content: Content): Content {
  return {
    ...content,
    heroImage: lightImage(content.heroImage),
    heroTitle: capitalizeBrand(currentCopy(content.heroTitle)),
    heroSubtitle: capitalizeBrand(content.heroSubtitle),
    intro: capitalizeBrand(currentCopy(content.intro)),
    memberOffer: content.memberOffer===undefined?undefined:capitalizeBrand(content.memberOffer),
    listings: content.listings.map(item => ({
      ...item, images: item.images.map(lightImage), title: capitalizeBrand(item.title), location: capitalizeBrand(item.location),
      property: capitalizeBrand(item.property), description: capitalizeBrand(item.description),
      price: capitalizeBrand(item.price), note: capitalizeBrand(item.note),
      features: item.features.map(capitalizeBrand), tags: item.tags.map(capitalizeBrand),
      translations: item.translations ? Object.fromEntries(Object.entries(item.translations).map(([locale,t]) => [locale, {
        ...t, ...(t.title!==undefined?{title:capitalizeBrand(t.title)}:{}),
        ...(t.description!==undefined?{description:capitalizeBrand(t.description)}:{}),
        ...(t.note!==undefined?{note:capitalizeBrand(t.note)}:{}),
        ...(t.features?{features:t.features.map(capitalizeBrand)}:{}),
      }])) : undefined,
    })),
  };
}

// Upgrade older stored content without losing the team's photos, pricing or other edits.
export function normalizeCatalog(content: Content): Content {
  if (content.catalogRevision === 8) return capitalizeCatalog(content);
  if (content.catalogRevision === 7) {
    // Rename only the four apartment types; keep inventory, photos, descriptions and pricing.
    const apartmentIds = new Set(["dn7-balcony", "dn7-one-bed", "hcm-airport", "hcm-airport-pool"]);
    const listings = content.listings.map(item => {
      if (!apartmentIds.has(item.id)) return item;
      const title = initialContent.listings.find(room => room.id === item.id)!.title;
      const translations = item.translations ? Object.fromEntries(Object.entries(item.translations).map(([locale, value]) => {
        // Remove stale title-only overrides so localized titles follow the new room names.
        const {title: _oldTitle, ...otherFields} = value;
        return [locale, otherFields];
      })) : undefined;
      return {...item, title, translations};
    });
    return capitalizeCatalog({...content, catalogRevision: 8, listings});
  }
  if (content.catalogRevision === 6) {
    // Remove obsolete listings from the public catalog while preserving all other cities and existing DN7 edits.
    const obsolete = new Set(["dn3-one-bed","dn3-two-bed","dn8-one-bed","dn8-two-bed"]);
    const work = initialContent.listings.find(item => item.id === "jwork")!;
    const listings = content.listings.filter(item => !obsolete.has(item.id)).map(item => {
      if (item.id === "dn7-balcony" || item.id === "dn7-one-bed") return {...item, property: "Jlivin · My Khe Beach"};
      if (item.id === "jwork") return {...item, description: work.description, images: work.images, features: work.features, note: work.note, price: "", translations: undefined};
      return item;
    });
    for (const room of initialContent.listings.filter(item => item.id.startsWith("dn1-") || item.id.startsWith("dn7-"))) {
      if (listings.some(item => item.id === room.id)) continue;
      const index = listings.findLastIndex(item => item.category === "stay" && item.location === "Da Nang");
      listings.splice(index + 1, 0, room);
    }
    if (!listings.some(item => item.id === "jwork")) listings.push(work);
    return normalizeCatalog({...content, catalogRevision: 7, listings});
  }
  if (content.catalogRevision === 5) {
    const concepts = new Set(["hoi-an", "local-food", "slow-living"]);
    const listings = content.listings.map(item => concepts.has(item.id) && item.category === "experience"
      ? {...item, published: false} : item);
    for (const tour of joyonTours) {
      if (!listings.some(item => item.id === tour.id || item.bookingUrl === tour.bookingUrl)) listings.push(tour);
    }
    return normalizeCatalog({...content, catalogRevision: 6, listings});
  }
  if (content.catalogRevision === 4) {
    const roomIds = new Set(["dn3-one-bed","dn3-two-bed","ha8-an-bang","ha8-balcony-studio","ha8-balcony-family-studio","hcm-airport","hcm-airport-pool"]);
    const rooms = initialContent.listings.filter(item => roomIds.has(item.id));
    const listings = content.listings.map(item => {
      const room = rooms.find(candidate => candidate.id === item.id);
      return room ? {...item, ...room, price: item.price || room.price,
        published: item.published, inquiryOnly: false,
        images: [...new Set([...room.images, ...item.images])].slice(0,20)} : item;
    });
    for (const room of rooms) {
      if (listings.some(item => item.id === room.id)) continue;
      const last = listings.findLastIndex(item => item.property === room.property);
      const firstOther = listings.findIndex(item => item.category !== "stay");
      listings.splice(last >= 0 ? last + 1 : firstOther >= 0 ? firstOther : listings.length, 0, room);
    }
    return normalizeCatalog({...content, catalogRevision: 5, listings});
  }
  if (content.catalogRevision === 3) return normalizeCatalog({
    ...content,
    catalogRevision: 4,
    heroImage: saltwalkCover,
    listings: content.listings.map(item => item.id === "dn7-balcony" ? {
      ...item,
      images: [saltwalkCover, ...item.images.filter(image => image !== saltwalkCover)].slice(0,20),
    } : item),
  });
  const brandText = (value: string) => value
    .replace(/JoyOn Hospitality Group/gi, "JHG")
    .replace(/\bjlivin\b/gi, "jlivin")
    .replace(/\bjwork\b/gi, "Jwork")
    .replace(/\bjexperience\b/gi, "Jexperience")
    .replace(/jlivin\s*[•·.]\s*/gi, "jlivin · ");
  const listings = content.listings.map(item => {
    let property = brandText(item.property);
    if (item.id.startsWith("dn7-") || (content.catalogRevision !== 2 && /^jlivin · An Thuong$/i.test(property) && !item.id.startsWith("dn8-"))) property = "jlivin · Saltwalk";
    if (item.id.startsWith("dn3-") || /^jlivin · (The Grace|My Khe Beach)$/i.test(property)) property = "jlivin · My Khe Beach";
    if (item.id.startsWith("dn8-")) property = "jlivin · An Thuong";
    if (item.id.startsWith("ha8-")) property = "jlivin · An Bang Beach";
    if (item.id.startsWith("hcm-")) property = "jlivin · Airport";
    return {...item, property, title: brandText(item.title), description: brandText(item.description), note: brandText(item.note), features: item.features.map(brandText), tags: item.tags.map(brandText)};
  });
  const additions: Listing[] = [];
  if (content.catalogRevision !== 2 && !listings.some(item => item.id.startsWith("dn8-") || item.property === "jlivin · An Thuong")) additions.push(...initialContent.listings.filter(item => item.id.startsWith("dn8-")));
  for (const branchId of ["ha8-an-bang","hcm-airport"]) {
    const branch = initialContent.listings.find(item => item.id === branchId)!;
    if (!listings.some(item => item.id === branchId || item.property.toLowerCase() === branch.property.toLowerCase())) additions.push(branch);
  }
  const insertion = listings.findIndex(item => item.category !== "stay");
  listings.splice(insertion < 0 ? listings.length : insertion, 0, ...additions);
  return normalizeCatalog({...content, catalogRevision: 3, heroTitle: brandText(content.heroTitle), heroSubtitle: brandText(content.heroSubtitle), intro: brandText(content.intro), listings});
}
