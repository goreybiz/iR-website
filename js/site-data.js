/* ==========================================================
   iLL RAiSED — SITE DATA
   This is the ONE file you edit to update shows and videos.
   - Add a new show: copy one { ... } block, paste it at the top
     of the list, and change the details.
   - Dates use "YYYY-MM-DD". Upcoming shows are worked out
     automatically, and the "NEXT SHOW" bar at the top of every
     page updates itself.
   - Leave a field as "" if you don't have it.
   ========================================================== */

const SITE = {
  bandName: "iLL RAiSED",
  bandcampAlbum: "https://illraised.bandcamp.com/album/malcriados",
  instagram: "https://www.instagram.com/illraisednyhc/",
  youtube: "https://www.youtube.com/@illraisednyhc5924",
  youtubeMusic: "https://music.youtube.com/channel/UCHFZW3CX7jYK66lson-gdkQ",
  spotify: "https://open.spotify.com/artist/1PlZLLI6GjfDeDgdcFjAoY",
  appleMusic: "https://music.apple.com/us/artist/ill-raised/1760883087",
  tidal: "https://tidal.com/artist/ill-raised/49503453",
};

/* YouTube videos on the homepage. "id" is the part after watch?v= */
const VIDEOS = [
  { id: "9nFNVfhThzk", title: "Live @ Thunderbird Hall — Latin Punk Fest '26, Philly PA (Highlights)" },
  { id: "STz8WgTzUbk", title: "58th Back To The NYHC Chronicles (Live @ Berlin)" },
  { id: "C4u-oR6Cs24", title: "T.D.M. Music Video" },
];

/* Full show list.
   flyer: put the flyer in images/flyers/ named by date (e.g. 2026-12-05.jpg) and set the path here
   tickets: link to Eventbrite / Dice / KYD, etc.
   Optional: note: "extra line of info", lineup: ["Band 1", "Band 2", ...] */
const SHOWS = [
  // ---------- 2026 ----------
  { date: "2026-12-12", title: "We the Bearers of Christmas Chaos", venue: "The Parkside Pub", city: "Whitestone, NY", doors: "7PM",
    price: "Free",
    lineup: ["POINT BLANK", "POLYABUSE", "RAW NERVE", "HIVEMIND", "iLL RAiSED", "VIPERS IN THE GRASS"],
    tickets: "", flyer: "images/flyers/2026-12-12.jpg" },
  { date: "2026-12-05", title: "La Armada", venue: "Lucky 13 Saloon", city: "NYC, NY", doors: "7PM",
    price: "$18/$20/$25 (DOS)", note: "*$20 at door with toy donation",
    lineup: ["LA ARMADA", "ISMADA", "FACA", "ENRAGE", "BLEED THE GODS", "iLL RAiSED"],
    tickets: "https://www.eventbrite.com/e/la-armada-lucky-13-saloon-tickets-1999443872446", flyer: "images/flyers/2026-12-05.jpg" },
  { date: "2026-11-07", title: "Phthalo Phest IV", venue: "The Meadows", city: "Brooklyn, NY", doors: "1:30PM", price: "$20+ (16+)", tickets: "https://kydlabs.com/e/EV2e7e8050-85ba-4402-bc6b-5c7dea647398?referral_id=g-84657455-632e-41db-b0d6-8a943fe1aac5", lineup: ["ANAKA", "PROTEST ART", "UCHIKATSU", "NO CALL NO SHOW", "INGAW", "iLL RAiSED", "RUST EATER", "STEALING SOCIETY", "GRAVED", "LITTLE MISS CARRIAGE", "A DEADLY ENDEAVOR", "CROWD THE AIRWAVES", "DISTANCE/TIME", "KYLER SANE", "MÖRDER", "THE SLEEPAWAYS", "BECOMING WOLVES", "LACUNA", "EVER DREAM", "PAPAS SIN SAL", "MINDBAZER"], flyer: "images/flyers/2026-11-07.jpg" },
  { date: "2026-10-24", title: "Parkside Pub Hardcore Halloween", venue: "Parkside Pub", city: "Whitestone, NY", doors: "4PM", price: "Free", tickets: "", lineup: ["RBNX", "SCR", "RUST EATER", "CHAKA", "HOSTILE INTENT", "iLL RAiSED", "GLITHC", "VIPERS IN THE GRASS"], flyer: "images/flyers/2026-10-24.jpg" },
  { date: "2026-10-17", title: "Hardcore Show", venue: "Bridge and Tunnel Brewery", city: "Ridgewood, NY", doors: "7PM", price: "$10 (18+)", tickets: "", lineup: ["BEAST FROM THE EAST", "iLL RAiSED", "FURiA", "NO WEAPON FORMED", "SINICYST"], flyer: "images/flyers/2026-10-17.jpg" },
  { date: "2026-09-26", title: "Daytime Show", venue: "Gold Sounds", city: "Brooklyn, NY", doors: "2PM", price: "$10 adv / $15 door", tickets: "", lineup: ["iLL RAiSED", "SQUEAMISH", "FURIA", "DIMMING"], flyer: "images/flyers/2026-09-26.jpg" },
  { date: "2026-09-19", title: "Knuckledown Records Presents", venue: "Bridge and Tunnel Brewery", city: "Ridgewood, NY", doors: "7PM", price: "$10", tickets: "", lineup: ["BUT, PYRITE", "iLL RAiSED", "ITALIAN BLOOD", "FUGU"], flyer: "images/flyers/2026-09-19.jpg" },
  { date: "2026-09-12", title: "Brooklyn Wreck Fest '26", venue: "TV Eye", city: "Ridgewood, NY", doors: "1PM", price: "$15 adv / $20 door (all ages)", tickets: "", lineup: ["NON-RESIDENTS", "GOOD TEAL", "TOUGH LUCK", "DIMMING", "MAJUNCHE", "DEATH ISLAND", "iLL RAiSED", "DISSIPATE", "50 DAYS OF ILIAM", "IRON GRIP", "FUGU", "ATROCIOUS", "MUDCUTTER", "PHNS"], flyer: "images/flyers/2026-09-12.jpg" },
  { date: "2026-07-26", title: "Knifetwister Records Birthday Bash", venue: "The Attic", city: "Brooklyn, NY", doors: "6PM", price: "$15 (21+)", tickets: "", lineup: ["GOOF GOBLIN", "NO CALL NO SHOW", "iLL RAiSED", "COP/OUT"], flyer: "images/flyers/2026-07-26.jpg" },
  { date: "2026-07-12", title: "NY Hardcore Chronicles Presents", venue: "The Bowery Palace", city: "NYC, NY", doors: "2PM", price: "Free (16+)", tickets: "", lineup: ["FAIL YOU", "NAILED TO THE CROSS", "iLL RAiSED", "TOTAL MELTDOWN", "CARLOS THE CHORDS", "HEDZO"], flyer: "images/flyers/2026-07-12.jpg" },
  { date: "2026-06-20", title: "Upper Depot Punk Fest", venue: "Upper Depot", city: "Hudson, NY", doors: "2PM", price: "Free (all ages)", tickets: "", lineup: ["HOMEBODIES", "GRIEF GROUP", "iLL RAiSED", "NICE TRY KID", "BRICK WINDOWS"], flyer: "images/flyers/2026-06-20.jpg" },
  { date: "2026-06-12", title: "Concrete to Rust Tour", venue: "Lurking Class Skate Shop", city: "Salisbury, MD", doors: "7PM doors / 8PM show", price: "All ages", tickets: "", lineup: ["SHOOT DA 5", "COLDVEIN", "iLL RAiSED", "KILBARRON"], flyer: "images/flyers/2026-06-12.jpg" },
  { date: "2026-05-23", title: "Latin Punk Fest '26", venue: "Thunder Bird Hall", city: "Philadelphia, PA", doors: "12PM", price: "All ages", tickets: "", lineup: ["CARO CANCIÓN", "ALEJANDRO MEOLA", "AMG RADIO", "FOGO", "iLL RAiSED", "PSYCHOPOMP", "JAYRITO Y LA ONDA"], flyer: "images/flyers/2026-05-23.jpg" },
  { date: "2026-05-03", title: "Poppy's Tavern PAHC", venue: "Poppy's Tavern", city: "Hatfield, PA", doors: "6PM", price: "$10 (all ages)", tickets: "", lineup: ["SICK SAD WORLD", "iLL RAiSED", "FORTUNES", "MIGHTOR"], flyer: "images/flyers/2026-05-03.jpg" },
  { date: "2026-05-02", title: "Southside Dreams x Rockero Foo", venue: "One Allegiance Brewery", city: "Chicago Ridge, IL", doors: "4PM", price: "$20", tickets: "", lineup: ["LA ARMADA", "AUGMENT", "SNUFFED", "HEAVYWEIGHT", "XENZO", "FACA", "FORTUNES", "EAST MOON", "iLL RAiSED"], flyer: "images/flyers/2026-05-02.jpg" },
  { date: "2026-02-28", title: "The Bunker", venue: "The Bunker", city: "Queens, NY", doors: "6PM", price: "$10", tickets: "", lineup: ["SHOOT DA 5", "INEVITABLE", "DEADSHOT", "GUESSED WRONG", "iLL RAiSED"], flyer: "images/flyers/2026-02-28.jpg" },

  // ---------- 2025 ----------
  { date: "2025-12-05", title: "Knuckledown", city: "Ridgewood, NY", lineup: ["BUT, PYRITE", "iLL RAiSED", "DIRTBAG IVY", "SERIAL POETS"], flyer: "images/flyers/2025-12-05.jpg" },
  { date: "2025-10-31", title: "Halloween Night", city: "Rockaway Beach, NY", lineup: ["DEPRESIÓN TROPICAL", "iLL RAiSED"], flyer: "images/flyers/2025-10-31.jpg" },
  { date: "2025-10-17", title: "Latino Hardcore Crew Fest 2", city: "LIC, NY", lineup: ["SUMMON THE PLAGUE", "iLL RAiSED", "DEADWEIGHT", "GUESSED WRONG", "DONTTELL", "FIRING SQUAD"], flyer: "images/flyers/2025-10-17.jpg" },
  { date: "2025-09-20", title: "Hardcore in the 914", city: "Ardsley, NY", lineup: ["REBELMATIC", "iLL RAiSED", "I DESTROYER", "WORLD'S DEMISE"], flyer: "images/flyers/2025-09-20.jpg" },
  { date: "2025-08-30", title: "Agua Santa", city: "LIC, NY", lineup: ["FURIA", "iLL RAiSED", "MALA ENTRANHA", "DENIAL", "ASKEADOS", "NO VALUES"], flyer: "images/flyers/2025-08-30.jpg" },
  { date: "2025-07-13", title: "Malle Booking", city: "Brooklyn, NY", lineup: ["DEMENCIA ALKOHOLIKA", "FURIA", "DEPRESIÓN TROPICAL", "TRENCH 10", "iLL RAiSED", "MASS DESTRUCTION", "IN DECAY", "VENTRILOQUIST", "PAPAS SIN SAL"], flyer: "images/flyers/2025-07-13.jpg" },
  { date: "2025-06-15", title: "El Bunker del Diablo", city: "LIC, NY", lineup: ["iLL RAiSED", "FURIA", "GLAMOUR WORLD", "HOME BODIES", "IRON GRIP"], flyer: "images/flyers/2025-06-15.jpg" },
  { date: "2025-06-14", title: "Warrior Chronicles", city: "Oakdale, NY", lineup: ["HOSTILE INTENT", "iLL RAiSED", "HIRAETH", "CHARGED FOR BATTLE", "GRACES OF CHAOS", "PRESENCE OF CONFLICT"], flyer: "images/flyers/2025-06-14.jpg" },
  { date: "2025-05-16", title: "Gnomecore Productions", city: "Astoria, NY", lineup: ["iLL RAiSED", "CULT DIALECT"], flyer: "images/flyers/2025-05-16.jpg" },
  { date: "2025-03-28", title: "Stone Knife Records", city: "LIC, NY", lineup: ["GOD'S FAVORITE", "FURIA", "TRENCH 10", "iLL RAiSED", "HUMAN TAXONOMY", "PAPAS SIN SAL"], flyer: "images/flyers/2025-03-28.jpg" },
  { date: "2025-03-16", title: "NYHC Chronicles at Berlin", city: "NYC, NY", lineup: ["HUB CITY STOMPERS", "REBELMATIC", "ANCIENT DOMAINS", "DIYING BREED", "iLL RAiSED"], flyer: "images/flyers/2025-03-16.jpg" },
  { date: "2025-02-08", title: "Knuckledown at Shillelagh", city: "Astoria, NY", lineup: ["BUT, PYRITE", "iLL RAiSED", "CHARGED FOR BATTLE", "BARBARIAN LAW"], flyer: "images/flyers/2025-02-08.jpg" },
  { date: "2025-01-25", title: "Benefit Show", city: "Astoria, NY", lineup: ["iLL RAiSED", "FURIA", "FACA", "PRESENCE OF CONFLICT", "TRENCH 10", "WARCLOUDS", "MORTAR"], flyer: "images/flyers/2025-01-25.jpg" },
  { date: "2025-01-18", title: "Juampy Mom Benefit", city: "Ridgewood, NY", lineup: ["DEPRESIÓN TROPICAL", "MASS DESTRUCTION", "iLL RAiSED", "HUMAN TAXONOMY", "HOME BODIES", "D3ADED"], flyer: "images/flyers/2025-01-18.jpg" },

  // ---------- 2024 ----------
  { date: "2024-12-28", title: "Vatos Locos & Sunset Stoop", city: "Brooklyn, NY", lineup: ["DEPRESIÓN TROPICAL", "iLL RAiSED", "DEMENCIA ALKOHOLIKA"], flyer: "images/flyers/2024-12-28.jpg" },
  { date: "2024-12-13", title: "NYHC Chronicles at Our Wicked Lady", city: "Brooklyn, NY", lineup: ["REBELMATIC", "INCENDIARY DEVICE", "END OF HOPE", "iLL RAiSED"], flyer: "images/flyers/2024-12-13.jpg" },
  { date: "2024-11-23", title: "Latino Hardcore Crew Fest", city: "LIC, NY", lineup: ["FURIA", "BEAST FROM THE EAST", "iLL RAiSED", "F.A.C.A."], flyer: "images/flyers/2024-11-23.jpg" },
  { date: "2024-09-28", title: "Mama Smokez", city: "Queens, NY", lineup: ["AL99", "D3ADED", "ARTESANZ", "FANBOYS", "iLL RAiSED", "FACA"], flyer: "images/flyers/2024-09-28.jpg" },
  { date: "2024-08-30", title: "Pineapple New York", city: "NYC, NY", lineup: ["FACA", "HOME BODIES", "iLL RAiSED", "ARTESANZ"], flyer: "images/flyers/2024-08-30.jpg" },
  { date: "2024-05-04", title: "Orlando's Birthday Bash", city: "Wallingford, CT", lineup: ["LAND PIRANHA", "THE ERRORISTS", "iLL RAiSED", "HATE THE WORLD", "ANTHROPIC", "MISSING HYSTERIA"], flyer: "images/flyers/2024-05-04.jpg" },
  { date: "2024-04-27", title: "Ostara Gathering Night", city: "LIC, NY", lineup: ["F.A.C.A.", "iLL RAiSED", "CULT DIALECT"], flyer: "images/flyers/2024-04-27.jpg" },
  { date: "2024-04-11", title: "Queenz NYHC & King Mob", city: "Queens, NY", lineup: ["END QUOTE", "FANBOYS", "KING MOB", "FACA", "iLL RAiSED"], flyer: "images/flyers/2024-04-11.jpg" },
  { date: "2024-03-22", title: "Trashley Productions", city: "Kearny, NJ", lineup: ["END QUOTE", "iLL RAiSED", "DRAGSHOLM", "SCASM", "THRONE OF EXILE", "AUGUST KILLED OCTOBER"], flyer: "images/flyers/2024-03-22.jpg" },
  { date: "2024-01-25", title: "Gold Sounds", city: "Brooklyn, NY", lineup: ["iLL RAiSED", "CASH BRIBE", "FOREIGN BODY", "EXPOLLUTANTS"], flyer: "images/flyers/2024-01-25.jpg" },


  // ---------- 2022 ----------
  { date: "2022-07-30", title: "Summer Rooftop Bash", city: "Bushwick, NY", lineup: ["iLL RAiSED", "ULTOR"], flyer: "images/flyers/2022-07-30.jpg" },
  { date: "2022-05-28", title: "Queenz NYHC & Pistabandas Unidas", city: "Queens, NY", lineup: ["AXLOTL", "CHERRY POP", "iLL RAiSED", "THE CAR BOMB PARADE", "CRAZY EDDIE"], flyer: "images/flyers/2022-05-28.jpg" },
  { date: "2022-05-13", title: "Knuckledown at Shillelagh", city: "Astoria, NY", lineup: ["BUT, PYRITE", "NECROTIC SOCIETY", "iLL RAiSED", "PEMBROKE"], flyer: "images/flyers/2022-05-13.jpg" },
  { date: "2022-02-12", title: "Roger Miret Benefit", city: "Queens, NY", lineup: ["MINIMAL ABSOLUTION", "SERIAL POETS", "YATRA", "CHARGED FOR BATTLE", "JUGGERNAUT", "FIRE IS MURDER", "STIGMA", "iLL RAiSED", "THE ERRORISTS", "DIEJA", "NON RESIDENTS", "EXAMINE"], flyer: "images/flyers/2022-02-12.jpg" },

  // ---------- 2021 ----------
  { date: "2021-12-17", title: "At the Shills", city: "Astoria, NY", lineup: ["LE RISKE", "ASKEADOS", "iLL RAiSED", "VINDICTA", "AXLOTL"], flyer: "images/flyers/2021-12-17.jpg" },
  { date: "2021-11-27", title: "Metal-Punk-Hardcore Fest", city: "Queens, NY", lineup: ["iLL RAiSED", "NECROTIC SOCIETY", "VINDICTA", "INSURREAL", "SLUGS ON SPEED", "FIRE IS MURDER", "NAGUAL", "SOUL CRUSHER"], flyer: "images/flyers/2021-11-27.jpg" },
  { date: "2021-11-06", title: "Non Residents Album Release", city: "Ridgewood, NY", lineup: ["BUT, PYRITE", "430 STEPS", "DIEJA", "iLL RAiSED"], flyer: "images/flyers/2021-11-06.jpg" },
  { date: "2021-10-10", title: "Non Residents Album Release", city: "Brooklyn, NY", lineup: ["NON RESIDENTS", "THE ERRORISTS", "iLL RAiSED"], flyer: "images/flyers/2021-10-10.jpg" },
  { date: "2021-09-11", title: "NYHC Never Forgets (outdoor)", city: "Queens, NY", lineup: ["THE ERRORISTS", "LE RISKE", "CHARGED FOR BATTLE", "iLL RAiSED"], flyer: "images/flyers/2021-09-11.jpg" },
];

/* Music page: the Bandcamp players are pasted directly into music/index.html. */

/* Gallery photos. Put image files in images/gallery/ and list them here.
   Optional: a small copy with the same name in images/gallery/thumbs/ makes the grid load faster.
   If there isn't one, the full photo is shown instead (ask Claude to "process new gallery photos").
   Black and white: add  bw: true  to a photo, e.g.
   { src: "images/gallery/Gallery_Photo_01.JPG", alt: "", bw: true }, */
const GALLERY = [
  // { src: "images/gallery/photo1.jpg", alt: "Live at TV Eye, 2026" },
  { src: "images/gallery/Gallery_Photo_01.JPG", alt: "" },
  { src: "images/gallery/Gallery_Photo_02.JPG", alt: "" },
  { src: "images/gallery/Gallery_Photo_03.JPG", alt: "" },
  { src: "images/gallery/Gallery_Photo_04.JPG", alt: "" },
  { src: "images/gallery/Gallery_Photo_05.JPG", alt: "", bw: true },
  { src: "images/gallery/Gallery_Photo_06.JPG", alt: "" },
  { src: "images/gallery/Gallery_Photo_07.JPG", alt: "" },
  { src: "images/gallery/Gallery_Photo_08.JPG", alt: "" },
  { src: "images/gallery/Gallery_Photo_09.JPG", alt: "" },
  { src: "images/gallery/Gallery_Photo_10.JPG", alt: "" },
  { src: "images/gallery/Gallery_Photo_11.JPG", alt: "" },
  { src: "images/gallery/Gallery_Photo_12.JPG", alt: "" },
  { src: "images/gallery/Gallery_Photo_13.JPG", alt: "" },
  { src: "images/gallery/Gallery_Photo_14.JPG", alt: "" },
  { src: "images/gallery/Gallery_Photo_15.JPG", alt: "" },
  { src: "images/gallery/Gallery_Photo_16.JPG", alt: "" },
  { src: "images/gallery/Gallery_Photo_17.JPG", alt: "" },
  { src: "images/gallery/Gallery_Photo_18.JPG", alt: "" },
  { src: "images/gallery/Gallery_Photo_19.JPG", alt: "" },
  { src: "images/gallery/Gallery_Photo_20.JPG", alt: "" },
  { src: "images/gallery/Gallery_Photo_21.JPG", alt: "" },
  { src: "images/gallery/Gallery_Photo_22.JPG", alt: "" },
  { src: "images/gallery/Gallery_Photo_23.JPG", alt: "" },
  { src: "images/gallery/Gallery_Photo_24.JPG", alt: "" },
  { src: "images/gallery/Gallery_Photo_25.JPG", alt: "" },
  { src: "images/gallery/Gallery_Photo_26.JPG", alt: "" },
  { src: "images/gallery/Gallery_Photo_27.JPG", alt: "" },
  { src: "images/gallery/Gallery_Photo_28.JPG", alt: "" },
  { src: "images/gallery/Gallery_Photo_29.JPG", alt: "" },
  { src: "images/gallery/Gallery_Photo_30.JPG", alt: "" },
  { src: "images/gallery/Gallery_Photo_31.JPG", alt: "" },
  { src: "images/gallery/Gallery_Photo_32.JPG", alt: "" },
];
