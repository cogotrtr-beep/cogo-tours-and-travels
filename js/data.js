/* =========================================================
   COGO TOURS & TRAVELS — CONTENT DATA
   All tariffs, packages, countries and locations live here.
   Edit this file to update the site content.
========================================================= */

window.COGO = {
  phone: '919884066830',
  phoneAlt: '919080666674',
  phoneDisplay: '+91 98840 66830',
  phoneAltDisplay: '+91 90806 66674',
  email: 'cogotrtr@gmail.com',
  site: 'www.cogotours.in',
  address: '1817/132, 13th Main Road, Anna Nagar West, Chennai - 600040, India.',
  hours: 'Monday – Saturday: 9:00 AM – 8:00 PM',
  facebook: 'https://www.facebook.com/share/18JGorqjMj/?mibextid=wwXIfr',
  instagram: '#',
  mapsDir: 'https://www.google.com/maps/dir/?api=1&destination=13.093779,80.200738'
};

/* ---------- Shared tariff blocks (single source of truth) ---------- */

const TARIFF_LOCAL = [
  ['Sedan (50 km)', '₹1,400'],
  ['Innova (50 km)', '₹2,000'],
  ['Innova Crysta (10 Hrs / 100 km)', '₹4,600']
];

const TARIFF_DAYPACK = [
  ['Sedan One Day Pack (250 km)', '₹4,500'],
  ['Innova One Day Pack (250 km)', '₹6,000'],
  ['Innova Crysta One Day Pack (250 km)', '₹6,750']
];

const NOTE_LUXURY = 'All other luxury cars, Urbania, Tempo Traveller & Buses are available at highly competitive rates.';

/* Helper: build a priced list */
function rateList(rows) {
  return `<ul class="rate-list">${rows.map(([label, price]) => `
    <li class="rate-row"><span class="rate-label">${label}</span>${price ? `<span class="rate-price">${price}</span>` : ''}</li>`).join('')}</ul>`;
}

/* Helper: build a plain bullet list */
function bulletList(rows) {
  return `<ul class="rate-list">${rows.map(r => `<li class="rate-row"><span class="rate-label">${r}</span></li>`).join('')}</ul>`;
}

function note(text, icon = '✨') {
  return `<p class="rate-note">${icon} ${text}</p>`;
}

/* ---------- Cogo Cabs tariff (reused across categories) ---------- */

const cogoCabsData = {
  title: 'Cogo Cabs Tariff',
  icon: '🚕',
  desc: 'Fixed tariffs for Sedan, Innova, Crysta, Urbania & Luxury Vehicles.',
  tabs: [{
    name: 'Standard & Luxury Rates',
    images: ['img/p-cabs.webp', 'img/cabmain.webp', 'img/cabcrista.webp', 'img/cabinova.webp'],
    content: `
      <h4 class="rate-title">⚡ Standard Local &amp; Day Rental Rates</h4>
      ${rateList([...TARIFF_LOCAL, ...TARIFF_DAYPACK])}
      ${note(NOTE_LUXURY, '🚐')}`
  }]
};

/* ---------- Full category engine ---------- */

window.CATEGORY_DATA = {

  cabs: {
    title: 'Cab Booking & Cogo Cabs',
    icon: '🚖',
    desc: 'Transparent tariffs for local hourly rides, full-day packages & outstation trips.',
    tabs: [
      {
        name: 'Local Hourly Rates',
        images: ['img/p-cabs.webp', 'img/cabmain.webp'],
        content: `
          <h4 class="rate-title">📍 City Local Packages</h4>
          ${rateList(TARIFF_LOCAL)}`
      },
      {
        name: 'One Day Pack (250 km)',
        images: ['img/cabcrista.webp', 'img/cabinova.webp'],
        content: `
          <h4 class="rate-title">🛣️ One Day Outstation / Long Pack (250 km included)</h4>
          ${rateList(TARIFF_DAYPACK)}
          ${note('All other luxury cars, Urbania, Tempo Traveller &amp; Buses are also available with competitive rates.', '🚍')}`
      }
    ]
  },

  'cogo-cabs': cogoCabsData,
  cabservices: cogoCabsData,

  chennai: {
    title: 'Tour Chennai Packages',
    icon: '🏛️',
    desc: 'Explore heritage, temple circuits, coastal ECR, and entertainment hubs.',
    tabs: [
      {
        name: 'Vehicle Tariffs',
        images: ['img/chennai-lg.webp', 'img/cabmain.webp'],
        content: `
          <h4 class="rate-title">🚗 Chennai Tour Vehicle Tariffs</h4>
          ${rateList([...TARIFF_LOCAL, ...TARIFF_DAYPACK])}
          ${note('All other luxury cars, Urbania, Tempo Travellers &amp; Buses are available at competitive rates!')}`
      },
      {
        name: 'Custom One Day Circuits',
        images: ['img/chennai-lg.webp', 'img/south-lg.webp'],
        content: `
          <h4 class="rate-title">📍 Custom-Made / Recommended One-Day Tours</h4>
          <p class="rate-intro">Choose any circuit below with vehicle charges based on the reference tariff:</p>
          ${bulletList([
            'Mahabalipuram &amp; Thirukazhukundram',
            'Kanchipuram &amp; Thirukazhukundram',
            'Periyapalayam &amp; Thiruthani',
            'Kanchipuram &amp; Thiruthani',
            'Putlur, Thiruvallur, Sriperumbudur, Thirumazhisai &amp; Thiruverkadu',
            'ECR Heritage Circuit: DakshinaChitra, Muttukadu Boating, Kovalam Beach, Crocodile Park, Tiger Cave &amp; Mahabalipuram',
            'Theme Park &amp; Fun: VGP, DakshinaChitra, Muttukadu Boating / Kovalam Beach',
            'Theme Park &amp; Fun: MGM Dizzee World, DakshinaChitra, Muttukadu Boating / Kovalam Beach'
          ])}`
      }
    ]
  },

  pilgrim: {
    title: 'Tour Pilgrim Circuits',
    icon: '🛕',
    desc: 'Sacred temple tours, heritage shrines, and spiritual one-day packages.',
    tabs: [
      {
        name: 'Heritage & Sakthi Circuits',
        images: ['img/flyer1.webp', 'img/flyer2.webp', 'img/flyer3.webp'],
        content: `
          <h4 class="rate-title">🛕 Popular One-Day Divine Packages</h4>
          ${bulletList([
            'Mahabalipuram &amp; Thirukazhukundram',
            'Kanchipuram &amp; Thirukazhukundram',
            'Periyapalayam &amp; Thiruthani',
            'Kanchipuram &amp; Thiruthani',
            'Putlur, Thiruvallur, Sriperumbudur, Thirumazhisai &amp; Thiruverkadu'
          ])}
          ${note('Tap any pamphlet above to zoom in and read the full itinerary.', '👆')}`
      }
    ]
  },

  'south-india': {
    title: 'Tour South India',
    icon: '🌴',
    desc: 'Misty hill stations, pristine beaches, spiritual temples & scenic escapes across South India.',
    tabs: [
      {
        name: 'Hill Stations & Nature',
        images: ['img/south-lg.webp'],
        content: `
          <h4 class="rate-title">🏔️ South India Popular Getaways</h4>
          ${bulletList([
            'Kodaikanal, Ooty, Coonoor, Munnar, Wayanad &amp; Coorg Escapes',
            'Kerala Backwaters, Alleppey Houseboats &amp; Thekkady Wildlife tours'
          ])}`
      },
      {
        name: 'Outstation Cab Tariffs',
        images: ['img/cabinova.webp'],
        content: `
          <h4 class="rate-title">🚗 Outstation Vehicle Rates (250 km / Day Base)</h4>
          ${rateList(TARIFF_DAYPACK)}
          ${note('Luxury Cabs, Urbania, Tempo Travellers &amp; Buses are available for long-distance South India tours.', '🚌')}`
      }
    ]
  },

  /* ---- Simple categories (single informational tab) ---- */

  journey: {
    title: 'Plan Your Journey', icon: '✈️',
    desc: 'Tailor-made itineraries for your next dream vacation.',
    tabs: [{ name: 'Custom Itinerary', images: ['img/hero.webp'],
      content: `<h4 class="rate-title">✈️ Built Around You</h4>
        <p class="rate-intro">Share your travel dates and requirements for custom quotes.</p>
        ${bulletList(['Domestic &amp; international holiday planning','Flights, hotels, cabs &amp; sightseeing in one quote','Family, group, corporate and student trips','Visa documentation support where needed'])}` }]
  },

  ticket: {
    title: 'Ticket Booking', icon: '🎟️',
    desc: 'Flight, Train & Bus Reservations.',
    tabs: [{ name: 'Reservations', images: ['img/p-ticket.webp'],
      content: `<h4 class="rate-title">🎟️ Instant Ticketing Assistance</h4>
        ${bulletList(['Domestic &amp; international flight reservations','Train ticket booking assistance','Bus &amp; tempo traveller seat booking','Group fare negotiation for 10+ passengers'])}` }]
  },

  tickets: {
    title: 'Ticket Booking', icon: '🎟️',
    desc: 'Flight, Train & Bus Reservations.',
    tabs: [{ name: 'Reservations', images: ['img/p-ticket.webp'],
      content: `<h4 class="rate-title">🎟️ Instant Ticketing Assistance</h4>
        ${bulletList(['Domestic &amp; international flight reservations','Train ticket booking assistance','Bus &amp; tempo traveller seat booking','Group fare negotiation for 10+ passengers'])}` }]
  },

  visa: {
    title: 'Visa Assistance', icon: '🛂',
    desc: 'Documentation & Processing Support.',
    tabs: [{ name: 'Visa Support', images: ['img/p-visa.webp'],
      content: `<h4 class="rate-title">🛂 End-to-End Visa Guidance</h4>
        <p class="rate-intro">End-to-end visa guidance for all international destinations.</p>
        ${bulletList(['Document checklist tailored to your destination','Form filling &amp; application review','Appointment scheduling support','Tourist, business and express categories'])}` }]
  },

  'north-india': {
    title: 'Tour North India', icon: '🏔️',
    desc: 'Golden Triangle, Kashmir, Himachal & Rajasthan.',
    tabs: [{ name: 'Highlights', images: ['img/p-north.webp'],
      content: `<h4 class="rate-title">🏔️ North India Packages</h4>
        <p class="rate-intro">Customized holiday packages across North India.</p>
        ${bulletList(['Golden Triangle — Delhi, Agra &amp; Jaipur','Kashmir valley, Gulmarg &amp; Pahalgam','Himachal — Shimla, Manali &amp; Dharamshala','Rajasthan royal palaces &amp; desert camps'])}` }]
  },

  'north-east': {
    title: 'Tour North East', icon: '🏞️',
    desc: 'Gangtok, Darjeeling, Assam & Meghalaya.',
    tabs: [{ name: 'Highlights', images: ['img/p-northeast.webp'],
      content: `<h4 class="rate-title">🏞️ North East Packages</h4>
        <p class="rate-intro">Scenic tour packages across the North Eastern states.</p>
        ${bulletList(['Gangtok, Lachung &amp; Tsomgo Lake','Darjeeling tea gardens &amp; toy train','Meghalaya — Shillong, Cherrapunji &amp; living root bridges','Assam — Kaziranga wildlife &amp; Brahmaputra cruises'])}` }]
  },

  'rest-of-india': {
    title: 'Tour Rest of India', icon: '🧭',
    desc: 'Goa, Gujarat, Odisha & Pan-India Destinations.',
    tabs: [{ name: 'Highlights', images: ['img/p-restofindia.webp'],
      content: `<h4 class="rate-title">🧭 Pan-India Destinations</h4>
        <p class="rate-intro">Unique tour plans for all Indian states and union territories.</p>
        ${bulletList(['Goa beaches &amp; nightlife','Gujarat — Rann of Kutch &amp; Statue of Unity','Odisha — Puri, Konark &amp; Chilika','Andaman &amp; Nicobar island escapes'])}` }]
  },

  international: {
    title: 'Tour International', icon: '✈️',
    desc: 'Dubai, Singapore, Thailand, Bali & Europe.',
    tabs: [{ name: 'Highlights', images: ['img/international-lg.webp'],
      content: `<h4 class="rate-title">✈️ International Packages</h4>
        <p class="rate-intro">Comprehensive international vacation packages with flight and visa support.</p>
        ${bulletList(['Dubai — city tour, desert safari &amp; Burj Khalifa','Singapore &amp; Malaysia combo tours','Thailand — Bangkok, Pattaya &amp; Phuket','Bali honeymoon specials','Europe multi-country group departures'])}` }]
  },

  corporate: {
    title: 'Corporate Tour', icon: '🏢',
    desc: 'MICE, Team Outings & Business Conferences.',
    tabs: [{ name: 'Corporate Travel', images: ['img/p-corporate.webp'],
      content: `<h4 class="rate-title">🏢 Corporate &amp; MICE</h4>
        <p class="rate-intro">Custom corporate packages and transport arrangements.</p>
        ${bulletList(['Team offsites &amp; annual day outings','Conference &amp; event logistics','Employee transport contracts','Airport pickups for visiting clients'])}` }]
  },

  students: {
    title: 'School & College Tour', icon: '🎓',
    desc: 'Educational Trips & Student Excursions.',
    tabs: [{ name: 'Student Trips', images: ['img/p-student.webp'],
      content: `<h4 class="rate-title">🎓 Safe Student Travel</h4>
        <p class="rate-intro">Safe and budget-friendly tours for educational institutions.</p>
        ${bulletList(['Industrial visits &amp; educational field trips','Verified drivers and escorted buses','Budget group accommodation','Full itinerary shared with faculty in advance'])}` }]
  },

  adventure: {
    title: 'Adventure Tour', icon: '🏕️',
    desc: 'Trekking, Camping & Thrill Activities.',
    tabs: [{ name: 'Adventure', images: ['img/p-adventure.webp'],
      content: `<h4 class="rate-title">🏕️ Action-Packed Itineraries</h4>
        <p class="rate-intro">Action-packed itineraries for outdoor enthusiasts.</p>
        ${bulletList(['Trekking &amp; hill camping','Wildlife safaris &amp; jungle stays','Water sports &amp; river rafting','Weekend adventure escapes from Chennai'])}` }]
  },

  honeymoon: {
    title: 'Honeymoon Tour', icon: '💖',
    desc: "Romantic Getaways & Couples' Retreats.",
    tabs: [{ name: 'Honeymoon', images: ['img/p-honeymoon.webp'],
      content: `<h4 class="rate-title">💖 Romantic Getaways</h4>
        <p class="rate-intro">Special honeymoon arrangements with luxury stays and private cabs.</p>
        ${bulletList(['Candlelight dinners &amp; room decoration','Private cab for the full trip','Maldives, Bali, Andaman &amp; Kerala favourites','Hill station couple retreats'])}` }]
  }
};

/* ---------- Visa destination countries ---------- */

window.VISA_COUNTRIES = [
  { name: 'United States (USA)', flag: '🇺🇸' },
  { name: 'United Kingdom (UK)', flag: '🇬🇧' },
  { name: 'Schengen / Europe', flag: '🇪🇺' },
  { name: 'United Arab Emirates (Dubai)', flag: '🇦🇪' },
  { name: 'Singapore', flag: '🇸🇬' },
  { name: 'Malaysia', flag: '🇲🇾' },
  { name: 'Thailand', flag: '🇹🇭' },
  { name: 'Australia', flag: '🇦🇺' },
  { name: 'Canada', flag: '🇨🇦' },
  { name: 'Japan', flag: '🇯🇵' },
  { name: 'Vietnam', flag: '🇻🇳' },
  { name: 'Saudi Arabia', flag: '🇸🇦' }
];

/* ---------- Cab location suggestions ---------- */

window.CAB_PICKUPS = [
  'Chennai Airport (MAA)',
  'Chennai Central Railway Station',
  'Chennai Egmore Station',
  'T. Nagar / Kodambakkam',
  'OMR / Sholinganallur (IT Corridor)',
  'Velachery / Guindy',
  'Koyambedu (CMBT)',
  'ECR / Neelankarai'
];

window.CAB_DROPS = [
  'Pondicherry / Puducherry',
  'Tirupati / Tirumala',
  'Mahabalipuram / ECR Beach Resorts',
  'Kanchipuram Heritage Town',
  'Vellore / Golden Temple',
  'Bengaluru City',
  'Local Chennai Full Day Sightseeing',
  'Local Airport Drop / Transfer'
];

/* ---------- Ongoing tours ---------- */

window.ONGOING = {
  domestic: {
    title: 'Ongoing Domestic Tours',
    sub: 'Fixed departures & group trails',
    gallery: ['img/chennai-lg.webp', 'img/pilgrim-lg.webp', 'img/south-lg.webp'],
    cta: 'Enquire ongoing Domestic Tours',
    slides: [
      { img: 'img/chennai.webp', alt: 'Chennai Heritage Trail', tag: 'Ongoing', tagType: 'live', name: 'Chennai Heritage Trail', meta: '3 Days • March 2026' },
      { img: 'img/pilgrim.webp', alt: 'Tirupati and Kanchipuram Tour', tag: 'Filling Fast', tagType: 'hot', name: 'Tirupati & Kanchi', meta: '2 Days • Weekend' },
      { img: 'img/south.webp', alt: 'Misty Munnar Tour', tag: 'Upcoming', tagType: 'soon', name: 'Misty Munnar', meta: '5 Days • Booking Open' }
    ]
  },
  international: {
    title: 'Ongoing International Tours',
    sub: 'Popular worldwide getaways',
    gallery: ['img/international-lg.webp'],
    cta: 'Enquire ongoing International Tours',
    slides: [
      { img: 'img/international.webp', alt: 'Dubai Express', tag: 'Ongoing', tagType: 'live', name: 'Dubai Extravaganza', meta: '5 Days • Special Deal' },
      { img: 'img/international.webp', alt: 'Singapore Tour', tag: 'Upcoming', tagType: 'soon', name: 'Singapore Escape', meta: '6 Days • Booking Open' },
      { img: 'img/international.webp', alt: 'European Highlights', tag: 'Upcoming', tagType: 'soon', name: 'European Highlights', meta: '10 Days • Group Tour' }
    ]
  }
};

/* ---------- Tour packages hub ---------- */

window.PACKAGES = [
  { key: 'chennai',       icon: '🏛️', img: 'img/chennai.webp',       title: 'Tour Chennai',        desc: 'Explore heritage, temples, beaches, and local sights.' },
  { key: 'pilgrim',       icon: '🛕', img: 'img/pilgrim.webp',       title: 'Tour Pilgrim',        desc: 'Shirdi Sai Darshan, Tirupati, Kanchipuram & spiritual circuits.' },
  { key: 'south-india',   icon: '🌴', img: 'img/south.webp',         title: 'Tour South India',    desc: 'Kodaikanal misty hills, Kerala backwaters & Coorg escapes.' },
  { key: 'north-india',   icon: '🏔️', img: 'img/north.webp',         title: 'Tour North India',    desc: 'Royal palaces, Golden Triangle tours & snow peaks.' },
  { key: 'north-east',    icon: '🏞️', img: 'img/northeast.webp',     title: 'Tour North East',     desc: 'Gangtok, Darjeeling, Meghalaya & pristine valleys.' },
  { key: 'rest-of-india', icon: '🧭', img: 'img/restofindia.webp',   title: 'Tour Rest of India',  desc: 'Explore unique destinations across all states & territories.' },
  { key: 'international', icon: '✈️', img: 'img/international.webp', title: 'Tour International',  desc: 'Unforgettable foreign trips to Dubai, Singapore & Europe.' },
  { key: 'corporate',     icon: '🏢', img: 'img/corporate.webp',     title: 'Corporate Tour',      desc: 'Tailored MICE, team retreats, and business outings.' },
  { key: 'students',      icon: '🎓', img: 'img/student.webp',       title: 'School College Tour', desc: 'Educational field trips and safe student excursions.' },
  { key: 'adventure',     icon: '🏕️', img: 'img/adventure.webp',     title: 'Adventure Tour',      desc: 'Trekking, camping, wildlife, and thrill-seeking trips.' },
  { key: 'honeymoon',     icon: '💖', img: 'img/honeymoon.webp',     title: 'Honeymoon Tour',      desc: "Romantic getaways and relaxing couples' retreats." },
  { key: 'cabs',          icon: '🚘', img: 'img/cabs.webp',          title: 'Cogo Cabs',           desc: 'Dedicated outstation & intercity cab packages.', cta: 'View Rates' }
];
