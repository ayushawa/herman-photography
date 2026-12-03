import assetManifest from './assetManifest.json';

export const HERMAN_BRAND = {
  name: 'Herman Photography',
  legalName: 'Herman Photography Inc.',
  photographer: 'Herman S',
  tagline: 'FOR THE WILDLY IN LOVE',
  subTagline: 'based in Toronto, Canada',
  specialtyLine: 'Toronto Wedding Photographer | Specialized in Destination Wedding',
  phoneDisplay: '647.300.0315',
  phoneDash: '647-300-0315',
  phoneHref: 'tel:+16473000315',
  email: 'her.man@hermanphotos.com',
  emailHref: 'mailto:her.man@hermanphotos.com',
  addressLines: [
    'Herman Photography Inc.',
    '15 Heritage Road Unit 24,',
    'Markham, ON, L3P 3T1, Canada',
  ],
  instagramHandle: '@hermanphotos',
  instagramUrl: 'https://instagram.com/hermanphotos',
  logoLight: '/assets/images/brand/herman-logo-2022.png',
  footerEmblem: '/assets/images/brand/herman-footer-logo.png',
};

export const HERO_SLIDES = [
  {
    src: '/assets/images/home/herman_photography_toronto_wedding_photography_destinaiton_wedding.jpg',
    alt: 'Herman Photography — Toronto and destination wedding photography',
  },
  {
    src: '/assets/images/weddings/missy_matt_wedding_hermanphotography_hollywood_los_angeles_0102_8462.jpg',
    alt: 'Missy and Matt — Hollywood Los Angeles destination wedding',
  },
  {
    src: '/assets/images/weddings/VJ_Aruba_Riu_Palace_Destination_Wedding_Photos-HerMan_Photography_Sneak_Peek_0016_.jpg',
    alt: 'Vanessa and Justin — Aruba Riu Palace destination wedding',
  },
  {
    src: '/assets/images/engagement/jess_sam_tokyo_engagement_herman_photography_0010_7610_copy.jpg',
    alt: 'Jess and Sam — Tokyo engagement session',
  },
  {
    src: '/assets/images/weddings/cecilia_raymond_BEST_0007_5853.jpg',
    alt: 'Cecilia and Raymond — Toronto wedding portrait',
  },
];

export const HERMAN_ABOUT_COPY = {
  bannerGreeting: 'OH HEY!',
  bannerTitle: "it's your photographer Herman",
  bannerSub: 'AND I WANT TO CAPTURE your love story',
  bioHeading: 'About Herman',
  bioParagraphs: [
    'Herman is a Toronto-based photographer who approaches weddings in a unique style. He loves capturing the emotions you go through on your big day with candid, contemporary, photojournalistic and documentary styles of shooting. He assures to provide you with an outstanding ensemble of photos and videos with all those heart-touching moments that were overlooked.',
    'He provides wedding photography & cinematography service for our wedding couples in Canada and worldwide. His style is clean, crisp and contemporary inspired by visual arts. We are high-ended professional team and giving a full service to every bride and groom that comes to us.',
    "Herman S is a highly experienced wedding photographer based in Toronto. With a passion for capturing the beauty of love, he specializes in both local weddings and destination weddings around the world. From breathtaking beaches in Mexico to exotic locations like Aruba and Punta Cana, Herman has traveled far and wide to document couples' special moments. His expertise extends beyond just taking stunning photos - he takes the time to understand each couple's unique love story, ensuring a personalized experience from start to finish. If you're planning a local or destination wedding, be sure to reach out to Herman and secure his availability for your big day!",
  ],
  servicesIntro: 'HerMan Photography includes many customized services in his wedding package, such as:',
  servicesList: [
    'Full day/half day wedding photography',
    'Image editing and retouching',
    'A second shoot',
    'Multiple location shoots',
    'Additional hours',
    'Slideshow',
    'High resolution pictures in a digital album',
    'Wedding highlights and full feature video',
  ],
  favThingsHeading: 'MY FAV THINGS',
  favThings: [
    {
      title: 'COFFEE SPOTS LIKE THIS',
      image: '/assets/images/about/06-Fav-Things-01.jpg',
      alt: 'Coffee spots like this — Herman Photography favorite things',
    },
    {
      title: 'RV TRAVEL',
      image: '/assets/images/about/06-Fav-Things-02.jpg',
      alt: 'RV Travel — Herman Photography favorite things',
    },
    {
      title: 'FILM PHOTOGRAPHY',
      image: '/assets/images/about/06-Fav-Things-03.jpg',
      alt: 'Film photography — Herman Photography favorite things',
    },
  ],
};

export const HERMAN_INVESTMENTS_INTRO =
  "All coverage includes the fully edited, high-resolution files storylined in a shareable slideshow, on a custom usb drive, and in a password-protected online gallery. We're committed to providing the best possible wedding photography experience and we're happy to be involved in this process with you. With all wedding collections, we offer complimentary consultations and planning assistance that includes location recommendations and virtual scouting, vendor referrals, and guidance in creating a photographic timeline.";

export const HERMAN_INSTAGRAM_IMAGES = assetManifest.home
  .filter((item) => item.filename.startsWith('ig_'))
  .slice(0, 6)
  .map((item, i) => ({
    id: i,
    src: item.local,
    alt: item.alt || `Herman Photography Instagram ${i + 1}`,
    href: HERMAN_BRAND.instagramUrl,
  }));

// Curated signature frames for the 5-column strip
export const SIGNATURE_FRAMES = [
  {
    src: '/assets/images/weddings/herman-photography-toronto-wedding-photography_2__5_.jpg',
    alt: 'Herman Photography Toronto wedding frame 1',
  },
  {
    src: '/assets/images/engagement/vivien_jacky_engagement_knox_college_herman_photography_0034_0292.jpg',
    alt: 'Knox College Toronto engagement session',
  },
  {
    src: '/assets/images/destination/herman-photography-toronto-wedding-photography-destination-wedding_3209.jpg',
    alt: 'Destination wedding photography frame',
  },
  {
    src: '/assets/images/weddings/mandy_sunny_0559_5618.jpg',
    alt: 'Mandy and Sunny Toronto wedding portrait',
  },
  {
    src: '/assets/images/engagement/jess_sam_tokyo_engagement_herman_photography_0047_7685_copy.jpg',
    alt: 'Jess and Sam Tokyo engagement frame',
  },
];

// Full raw gallery sequences from Squarespace collections
export const WEDDING_GALLERY_SEQUENCE = assetManifest.weddings
  .filter((item) => item.sourcePage === 'wedding-gallery.html' || item.sourcePage === 'weddings-portfolio.html')
  .filter((item, idx, arr) => arr.findIndex((x) => x.original === item.original) === idx)
  .map((item) => ({
    url: item.local,
    alt: item.alt || 'Herman Photography Toronto Wedding',
    caption: 'Toronto Wedding Photography — Herman Photography',
  }));

export const CURATED_WEDDING_SEQUENCE = assetManifest.weddings
  .filter((item) => item.sourcePage === 'wedding-portfolio-gallery.html')
  .map((item) => ({
    url: item.local,
    alt: item.alt || 'Herman Photography Wedding Portfolio',
    caption: 'Curated Wedding Portfolio — Herman Photography',
  }));

export const ENGAGEMENT_FEATURED_SEQUENCE = assetManifest.engagement
  .filter((item) => item.sourcePage === 'engagement-portfolio.html')
  .map((item) => ({
    url: item.local,
    alt: item.alt || 'Herman Photography Engagement Session',
    caption: 'Engagement Photography — Herman Photography',
  }));

export const ENGAGEMENT_GALLERY_SEQUENCE = assetManifest.engagement
  .filter((item) => item.sourcePage === 'engagement-portfolio-gallery.html')
  .map((item) => ({
    url: item.local,
    alt: item.alt || 'Herman Photography Engagement Gallery',
    caption: 'Engagement Gallery — Herman Photography',
  }));

export const DESTINATION_SEQUENCE = assetManifest.destination.map((item) => ({
  url: item.local,
  alt: item.alt || 'Herman Photography Destination Wedding',
  caption: 'Destination Wedding Photography — Herman Photography',
}));

// Fallback data mirrors server/utils/seedData.js so UI works seamlessly even if API/DB is offline
export const FALLBACK_PACKAGES = [
  {
    title: 'TORONTO WEDDING PHOTOGRAPHY PACKAGES',
    slug: 'toronto-wedding-photography-packages',
    category: 'toronto-wedding',
    description:
      'Complete local Toronto and GTA wedding day storytelling led by Chief Photographer HerMan S and a dedicated second-shoot photographer.',
    price: 3999,
    currency: 'CAD',
    priceLabel: 'STARTING AT CAD 3,999',
    features: [
      '2 hours engagement session',
      'Chief Photographer (HerMan S)',
      'Second-Shoot Photographer',
      'Up to 15 Hours of Continuous Wedding Day Coverage',
      'Online Web Gallery',
      'Full Sized Unbranded Digital Files',
    ],
    coverImage: '/assets/images/investments/03-Adventurous-Couples.jpg',
    ctaLabel: 'VIEW PORTFOLIO',
    ctaLink: '/weddings-portfolio',
  },
  {
    title: 'DESTINATION WEDDING PHOTOGRAPHY PACKAGES',
    slug: 'destination-wedding-photography-packages',
    category: 'destination-wedding',
    description:
      'Worldwide destination wedding photography across Mexico, Aruba, Punta Cana, Europe, and beyond—including both local Toronto and destination engagement sessions.',
    price: 4999,
    currency: 'CAD',
    priceLabel: 'STARTING AT CAD 4,999',
    features: [
      '2 Hours Local Toronto Engagement Session',
      '2 Hours Destination Engagement Session',
      'Chief Photographer (HerMan S)',
      'Up to 15 Hours of Continuous Wedding Day Coverage',
      'Online Web Gallery',
      'Full Sized Unbranded Digital Files',
    ],
    coverImage: '/assets/images/investments/04-Elopements.jpg',
    ctaLabel: 'VIEW WORK',
    ctaLink: '/destination-weddings-portfolio',
  },
  {
    title: 'ENGAGEMENT / PRE-WEDDING PHOTOGRAPHY SESSION',
    slug: 'engagement-pre-wedding-photography-session',
    category: 'engagement',
    description:
      'Full-production pre-wedding and engagement photography experience with dedicated lighting assistance, professional styling, and heirloom prints.',
    price: 4999,
    currency: 'CAD',
    priceLabel: 'STARTING AT $4,999',
    features: [
      'Chief Photographer (HerMan S)',
      'Lighting Assistant',
      'Makeup & Hair Styling by MYU Makeup (myumakeup.com)',
      '5 Hours Coverage',
      '25 Photos with Professional Retouches',
      '1 20x30” Canvas Engagement',
      'Photo Album',
    ],
    coverImage: '/assets/images/investments/05-Intimate-Weddings.jpg',
    ctaLabel: 'TAKE A PEEK',
    ctaLink: '/engagement-portfolio',
  },
];

export const FALLBACK_TESTIMONIALS = [
  {
    coupleName: 'VANESSA & JUSTIN',
    slug: 'vanessajustin',
    legacyPath: '/kind-words-1/vanessajustin',
    headline: '“From our first meeting, we knew we found the perfect photographer.”',
    review:
      "From our first meeting, we knew we found the perfect photographer. He's very professional, kind and always goes above and beyond for his clients. We were so impressed with his photography and professionalism during our engagement session, we hired him for both our local and destination wedding! Working with Herman and Michelle was great. They truly made it a stress free experience and we couldn't have asked for a better team for the job. Herman was not only our photographer, but someone we now call a friend. We can't wait for future photo sessions!",
    paragraphs: [
      "From our first meeting, we knew we found the perfect photographer. He's very professional, kind and always goes above and beyond for his clients.",
      'We were so impressed with his photography and professionalism during our engagement session, we hired him for both our local and destination wedding!',
      "Working with Herman and Michelle was great. They truly made it a stress free experience and we couldn't have asked for a better team for the job. Herman was not only our photographer, but someone we now call a friend. We can't wait for future photo sessions!",
    ],
    location: 'Toronto & Aruba Riu Palace',
    author: 'Herman Sham',
    publishedDate: 'October 7, 2019',
    coverImage: '/assets/images/weddings/VJ_Aruba_Riu_Palace_Destination_Wedding_Photos-HerMan_Photography_Sneak_Peek_0016_.jpg',
  },
  {
    coupleName: 'ANGEL & VINCENT',
    slug: 'michelle-joel-sesyt-xtr9e-r2fyx-w7kbe-4w6fh',
    legacyPath: '/kind-words-1/michelle-joel-sesyt-xtr9e-r2fyx-w7kbe-4w6fh',
    headline: '“No terrain will stop him from getting that perfect photo for you.”',
    review:
      'We took our engagement photos at Tobermory, which is a fantastic place if you want mother nature as your scenery. With that said, there are a few spots which are extremely difficult for the photographer to take photos from. For Herman however, no terrain will stop him from getting that perfect photo for you - he will do everything a human possibly can to get that shot for you.',
    paragraphs: [
      'We took our engagement photos at Tobermory, which is a fantastic place if you want mother nature as your scenery. With that said, there are a few spots which are extremely difficult for the photographer to take photos from. For Herman however, no terrain will stop him from getting that perfect photo for you - he will do everything a human possibly can to get that shot for you.',
    ],
    location: 'Tobermory, Ontario',
    author: 'The Coast Kit',
    publishedDate: 'October 7, 2019',
    coverImage: '/assets/images/engagement/herman-photography-toronto-wedding-photography-engagement_4868.jpg',
  },
];

export const FALLBACK_PORTFOLIO_PROJECTS = [
  {
    title: 'Missy & Matt — Hollywood Celebration',
    slug: 'missy-and-matt-hollywood',
    coupleNames: 'Missy + Matt',
    category: 'destination',
    location: 'Hollywood, Los Angeles',
    badge: 'Destination Wedding',
    excerpt: 'Sun-drenched portraits and timeless celebratory moments captured in the heart of Hollywood, Los Angeles.',
    description: 'An unforgettable Los Angeles destination wedding photographed with Herman Photography’s signature clean, crisp, and candid documentary approach.',
    storySections: [
      {
        heading: 'California Light & Candid Emotion',
        body: 'Missy and Matt celebrated their love in Hollywood, Los Angeles surrounded by family and friends. From quiet preparation moments to golden-hour portraits across iconic city backdrops, every frame balances editorial poise with unscripted emotion.',
      },
    ],
    details: {
      photographer: 'Herman Photography (HerMan S)',
      location: 'Hollywood, Los Angeles, CA',
      collection: 'Destination Weddings',
      style: 'Clean, Crisp & Documentary',
      coverage: 'Full Day Wedding Coverage',
    },
    coverImage: '/assets/images/weddings/missy_matt_wedding_hermanphotography_hollywood_los_angeles_0102_8462.jpg',
    bannerImage: '/assets/images/weddings/missy_matt_wedding_hermanphotography_hollywood_los_angeles_0103_8469.jpg',
    galleryImages: [
      { url: '/assets/images/weddings/missy_matt_wedding_hermanphotography_hollywood_los_angeles_0102_8462.jpg', caption: 'Missy & Matt — Hollywood, Los Angeles', alt: 'Missy and Matt wedding portrait in Hollywood' },
      { url: '/assets/images/weddings/missy_matt_wedding_hermanphotography_hollywood_los_angeles_0103_8469.jpg', caption: 'Evening portraits in Los Angeles', alt: 'Missy and Matt candid celebration' },
      { url: '/assets/images/weddings/missy_matt_wedding_hermanphotography_hollywood_los_angeles_0087_8402.jpg', caption: 'Golden hour moments', alt: 'Missy and Matt outdoor wedding portrait' },
    ],
    featured: true,
    sortOrder: 1,
  },
  {
    title: 'Vanessa & Justin — Aruba Riu Palace',
    slug: 'vanessa-and-justin-aruba',
    coupleNames: 'Vanessa + Justin',
    category: 'destination',
    location: 'Riu Palace, Aruba',
    badge: 'Featured Kind Words',
    excerpt: 'Following their Toronto engagement session, Vanessa and Justin invited Herman to photograph both their local and Aruba destination weddings.',
    description: '“We were so impressed with his photography and professionalism during our engagement session, we hired him for both our local and destination wedding!” — Vanessa & Justin',
    storySections: [
      {
        heading: 'From Toronto to Aruba',
        body: 'After connecting during their engagement session in Toronto, Vanessa and Justin entrusted Herman Photography with documenting both their local celebration and their beachfront destination wedding at Riu Palace in Aruba.',
      },
    ],
    details: {
      photographer: 'Herman Photography (HerMan S)',
      location: 'Riu Palace, Aruba',
      collection: 'Destination Weddings',
      style: 'Photojournalistic & Beachfront Editorial',
      coverage: 'Local & Destination Wedding Coverage',
    },
    coverImage: '/assets/images/weddings/VJ_Aruba_Riu_Palace_Destination_Wedding_Photos-HerMan_Photography_Sneak_Peek_0016_.jpg',
    bannerImage: '/assets/images/destination/herman-photography-toronto-wedding-photography-destination-wedding_.jpg',
    galleryImages: [
      { url: '/assets/images/weddings/VJ_Aruba_Riu_Palace_Destination_Wedding_Photos-HerMan_Photography_Sneak_Peek_0016_.jpg', caption: 'Vanessa & Justin — Riu Palace, Aruba', alt: 'Vanessa and Justin Aruba wedding portrait' },
      { url: '/assets/images/destination/herman-photography-toronto-wedding-photography-destination-wedding___1_.jpg', caption: 'Tropical ceremony setting', alt: 'Destination wedding ceremony scene' },
      { url: '/assets/images/destination/herman-photography-toronto-wedding-photography-destination-wedding___2_.jpg', caption: 'Oceanfront portraits', alt: 'Oceanfront couple portrait' },
    ],
    featured: true,
    sortOrder: 2,
  },
  {
    title: 'Jess & Sam — Tokyo Engagement',
    slug: 'jess-and-sam-tokyo',
    coupleNames: 'Jess + Sam',
    category: 'engagement',
    location: 'Tokyo, Japan',
    badge: 'International Session',
    excerpt: 'An intimate pre-wedding and engagement story through the streets, architecture, and quiet corners of Tokyo, Japan.',
    description: 'Clean, contemporary framing meets candid storytelling across Tokyo’s iconic avenues and serene architectural landmarks.',
    storySections: [
      {
        heading: 'Visual Arts in Tokyo',
        body: 'Inspired by urban geometry and quiet moments amid bustling city life, Jess and Sam’s engagement session in Tokyo blends editorial composition with authentic movement.',
      },
    ],
    details: {
      photographer: 'Herman Photography (HerMan S)',
      location: 'Tokyo, Japan',
      collection: 'Engagement & Pre-Wedding',
      style: 'Contemporary Visual Arts',
      coverage: 'Destination Engagement Session',
    },
    coverImage: '/assets/images/engagement/jess_sam_tokyo_engagement_herman_photography_0010_7610_copy.jpg',
    bannerImage: '/assets/images/engagement/jess_sam_tokyo_engagement_herman_photography_0072_7757_copy.jpg',
    galleryImages: [
      { url: '/assets/images/engagement/jess_sam_tokyo_engagement_herman_photography_0010_7610_copy.jpg', caption: 'Jess & Sam in Tokyo', alt: 'Jess and Sam Tokyo engagement portrait' },
      { url: '/assets/images/engagement/jess_sam_tokyo_engagement_herman_photography_0047_7685_copy.jpg', caption: 'Walking through Tokyo', alt: 'Jess and Sam walking in Tokyo' },
      { url: '/assets/images/engagement/jess_sam_tokyo_engagement_herman_photography_0072_7757_copy.jpg', caption: 'Architectural framing', alt: 'Jess and Sam architectural engagement shot' },
    ],
    featured: true,
    sortOrder: 3,
  },
  {
    title: 'Cecilia & Raymond — Toronto Wedding',
    slug: 'cecilia-and-raymond-toronto',
    coupleNames: 'Cecilia + Raymond',
    category: 'weddings',
    location: 'Toronto, Canada',
    badge: 'Toronto Wedding',
    excerpt: 'Classic Toronto elegance captured with crisp natural light, emotional vows, and unforgettable reception energy.',
    description: 'Cecilia and Raymond’s Toronto wedding balances refined portraits with spontaneous joy shared across every hour of their celebration.',
    storySections: [],
    details: { photographer: 'Herman Photography (HerMan S)', location: 'Toronto, ON, Canada', collection: 'Weddings' },
    coverImage: '/assets/images/weddings/cecilia_raymond_BEST_0007_5853.jpg',
    bannerImage: '/assets/images/weddings/cecilia_raymond_BEST_0094_8804.jpg',
    galleryImages: [
      { url: '/assets/images/weddings/cecilia_raymond_BEST_0007_5853.jpg', caption: 'Cecilia & Raymond — Portrait', alt: 'Cecilia and Raymond portrait' },
      { url: '/assets/images/weddings/cecilia_raymond_BEST_0094_8804.jpg', caption: 'Evening celebration', alt: 'Cecilia and Raymond celebration' },
    ],
    featured: true,
    sortOrder: 4,
  },
  {
    title: 'Mandy & Sunny — Toronto Wedding',
    slug: 'mandy-and-sunny-toronto',
    coupleNames: 'Mandy + Sunny',
    category: 'weddings',
    location: 'Toronto, Canada',
    badge: 'Toronto Wedding',
    excerpt: 'Four signature frames from Mandy and Sunny’s vibrant Toronto wedding day, rich with family tradition and modern romance.',
    description: 'Capturing every chapter of Mandy and Sunny’s celebration from morning traditions through golden hour portraits and late-night dancing.',
    storySections: [],
    details: { photographer: 'Herman Photography (HerMan S)', location: 'Toronto, ON, Canada', collection: 'Weddings' },
    coverImage: '/assets/images/weddings/mandy_sunny_0160_5086.jpg',
    bannerImage: '/assets/images/weddings/mandy_sunny_0559_5618.jpg',
    galleryImages: [
      { url: '/assets/images/weddings/mandy_sunny_0160_5086.jpg', caption: 'Mandy & Sunny — Morning moments', alt: 'Mandy and Sunny morning' },
      { url: '/assets/images/weddings/mandy_sunny_0559_5618.jpg', caption: 'Bride & groom portrait', alt: 'Mandy and Sunny portrait' },
    ],
    featured: true,
    sortOrder: 5,
  },
  {
    title: 'Tricia & Shawn — Toronto Wedding',
    slug: 'tricia-and-shawn-toronto',
    coupleNames: 'Tricia + Shawn',
    category: 'weddings',
    location: 'Toronto, Canada',
    badge: 'Toronto Wedding',
    excerpt: 'Crisp architectural portraits and deeply personal moments from Tricia and Shawn’s wedding celebration in Toronto.',
    description: 'A refined Toronto wedding story crafted with Herman’s clean, crisp visual arts sensibility.',
    storySections: [],
    details: { photographer: 'Herman Photography (HerMan S)', location: 'Toronto, ON, Canada', collection: 'Weddings' },
    coverImage: '/assets/images/weddings/tricia_shawn_0008_6802.jpg',
    bannerImage: '/assets/images/weddings/tricia_shawn_0064_4968.jpg',
    galleryImages: [
      { url: '/assets/images/weddings/tricia_shawn_0008_6802.jpg', caption: 'Tricia & Shawn — Getting ready', alt: 'Tricia and Shawn' },
      { url: '/assets/images/weddings/tricia_shawn_0055_4952.jpg', caption: 'First look & portraits', alt: 'Tricia and Shawn portrait' },
    ],
    featured: true,
    sortOrder: 6,
  },
  {
    title: 'Vivien & Jacky — Knox College Engagement',
    slug: 'vivien-and-jacky-knox-college',
    coupleNames: 'Vivien + Jacky',
    category: 'engagement',
    location: 'Knox College, Toronto',
    badge: 'Toronto Landmark',
    excerpt: 'Gothic cloisters, stone archways, and soft afternoon light at historic Knox College in downtown Toronto.',
    description: 'Vivien and Jacky’s engagement session at Knox College showcases historic Toronto architecture paired with effortless romantic movement.',
    storySections: [],
    details: { photographer: 'Herman Photography (HerMan S)', location: 'Knox College, University of Toronto', collection: 'Engagement' },
    coverImage: '/assets/images/engagement/vivien_jacky_engagement_knox_college_herman_photography_0034_0292.jpg',
    bannerImage: '/assets/images/engagement/vivien_jacky_engagement_knox_college_herman_photography_0060_4692.jpg',
    galleryImages: [
      { url: '/assets/images/engagement/vivien_jacky_engagement_knox_college_herman_photography_0034_0292.jpg', caption: 'Knox College archways', alt: 'Vivien and Jacky' },
      { url: '/assets/images/engagement/vivien_jacky_engagement_knox_college_herman_photography_0060_4692.jpg', caption: 'Cloister portraits', alt: 'Vivien and Jacky cloister' },
    ],
    featured: true,
    sortOrder: 7,
  },
  {
    title: 'Phoebe & Thomas — Toronto Wedding',
    slug: 'phoebe-and-thomas-toronto',
    coupleNames: 'Phoebe + Thomas',
    category: 'weddings',
    location: 'Toronto, Canada',
    badge: 'Toronto Wedding',
    excerpt: 'Intimate glances and joyful celebration from Phoebe and Thomas’s wedding day in Toronto.',
    description: 'Photographed with an emphasis on candid emotion and refined natural-light portraits.',
    storySections: [],
    details: { photographer: 'Herman Photography (HerMan S)', location: 'Toronto, ON, Canada', collection: 'Weddings' },
    coverImage: '/assets/images/weddings/phoebe_thomas_0011_0216.jpg',
    bannerImage: '/assets/images/weddings/phoebe_thomas_0369_0633.jpg',
    galleryImages: [
      { url: '/assets/images/weddings/phoebe_thomas_0011_0216.jpg', caption: 'Phoebe & Thomas — Morning vows', alt: 'Phoebe and Thomas' },
      { url: '/assets/images/weddings/phoebe_thomas_0369_0633.jpg', caption: 'Evening portraits', alt: 'Phoebe and Thomas evening' },
    ],
    featured: true,
    sortOrder: 8,
  },
  {
    title: 'J & B — Las Vegas Engagement',
    slug: 'j-and-b-las-vegas',
    coupleNames: 'J + B',
    category: 'engagement',
    location: 'Las Vegas, Nevada',
    badge: 'Destination Engagement',
    excerpt: 'Desert horizons and vibrant Las Vegas energy captured in a bold six-part engagement series.',
    description: 'From sweeping desert vistas outside the city to electric evening portraits, J & B’s Las Vegas engagement session celebrates adventure and romance.',
    storySections: [],
    details: { photographer: 'Herman Photography (HerMan S)', location: 'Las Vegas, NV', collection: 'Engagement & Destination' },
    coverImage: '/assets/images/engagement/j_b_lasvegas_0004_2986.jpg',
    bannerImage: '/assets/images/engagement/j_b_lasvegas_0079_3209.jpg',
    galleryImages: [
      { url: '/assets/images/engagement/j_b_lasvegas_0004_2986.jpg', caption: 'Las Vegas session opening frame', alt: 'J and B' },
      { url: '/assets/images/engagement/j_b_lasvegas_0011_3002.jpg', caption: 'Golden desert backdrop', alt: 'J and B desert' },
    ],
    featured: true,
    sortOrder: 9,
  },
];
