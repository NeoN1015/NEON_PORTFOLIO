// All the words on the site live here. Edit this file to change content.
// Source: Gerald's resume (Oct 2026) + GitHub NeoN1015.
export const me = {
  name: 'Gerald',
  last: 'Esplana',
  full: 'Gerald C. Esplana',
  handle: 'NeoN1015',
  role: 'engineer',
  title: 'Computer engineering student · embedded & full-stack',
  school: 'BS Computer Engineering · Colegio de Muntinlupa · class of 2027',
  city: 'Muntinlupa City, Philippines',
  tz: 'Asia/Manila',
  email: 'geraldesplana42@gmail.com',
  quote: "I like things that work in the real world: a sensor that notices, a circuit that decides, a screen someone actually uses.",
}

export const links = [
  { label: 'GitHub', url: 'https://github.com/NeoN1015' },
  // Add when ready, e.g. { label: 'TikTok', url: 'https://www.tiktok.com/@you' }
  // { label: 'YouTube', url: '' },
]

// The opening's resolved screen: big word top-left, serif line bottom-right, three notes on the nucleus
export const hero = {
  big: 'STAY CURIOUS,', // ENGINEER from the intro sentence decodes into this
  serif: 'engineer everything.',
  tags: [
    ['Circuits,', 'tested on the bench.'],
    ['Signals,', 'read off an ESP32.'],
    ['Screens,', 'someone actually uses.'],
  ],
  foot: 'Embedded · Full stack · Machine learning · Networks',
}

// *word* = red italic serif
export const motto = 'Curiosity is my whole *method:* take it *apart,* learn how it *works,* then build it *better.*'

// Newest first
export const projects = [
  {
    title: 'PsycheScan',
    kind: 'Thesis · 2025 – now',
    line: 'Real-time early detection of stress and anxiety from vital-signs sensors, read by a hybrid CNN-LSTM model. Includes a browser-only site that records ESP32 sensor sessions over USB.',
    tags: ['Python', 'CNN-LSTM', 'ESP32', 'React', 'Web Serial'],
    glyph: 'wave',
    links: [
      { label: 'Live site', url: 'https://neon1015.github.io/PsycheScan/official/' },
      { label: 'Data site', url: 'https://neon1015.github.io/PsycheScan/' },
      { label: 'Code', url: 'https://github.com/NeoN1015/PsycheScan' },
    ],
  },
  {
    title: 'Sprint Slayer',
    kind: 'Web + desktop + mobile · 2026',
    line: 'A Scrum board where every sprint is a boss fight. Plan the tasks, finish them with proof, and each one hits the boss. One app for Windows, Android and the web, kept in sync through Supabase.',
    tags: ['JavaScript', 'Supabase', 'WebView2', 'Android'],
    glyph: 'boss',
    links: [
      { label: 'Play the demo', url: 'https://neon1015.github.io/SPRINT-SLAYER/' },
      { label: 'Code', url: 'https://github.com/NeoN1015/SPRINT-SLAYER' },
    ],
  },
  {
    title: 'NeoN PC Monitor',
    kind: 'Desktop app · 2026',
    line: 'A Windows app that estimates how much power a PC draws and what it costs. Live watts on a 3D model of my desk, billing cycles, app tracking, and an LSTM autoencoder that flags unusual use.',
    tags: ['Python', 'Tkinter', 'SQLite', 'LSTM'],
    glyph: 'watt',
    links: [{ label: 'Code', url: 'https://github.com/NeoN1015/PC-MONITORING' }],
  },
  // Its code is private: link only to the preview repo, never to source or a Setup file.
  {
    title: 'Karaoke Maker',
    kind: 'Desktop app · in development',
    line: 'Turns a song into karaoke on Windows. It takes out the singer, finds the lyrics and lights up each word as it is sung, with Tagalog songs in mind. A phone works as the remote.',
    tags: ['Python', 'Demucs', 'Whisper', 'Tkinter'],
    glyph: 'mic',
    links: [{ label: 'See the preview', url: 'https://github.com/NeoN1015/Karaoke' }],
  },
  {
    title: 'SmartPOS',
    kind: 'Full stack · 2026',
    line: 'Role-based point of sale for small businesses: sales, change, receipts and live inventory, plus a decision-support dashboard with profit, top sellers and restock alerts. Stall Blotter is its pocket Android till.',
    tags: ['React', 'PHP', 'SQLite', 'Tailwind', 'Recharts'],
    glyph: 'till',
    links: [{ label: 'Code', url: 'https://github.com/NeoN1015/POS_DSS_Project' }],
  },
  {
    title: 'Contactless Sanitizer',
    kind: 'Embedded · 2026',
    line: 'A touch-free dispenser: IR proximity sensors tell an Arduino when a hand arrives, and it releases exactly one dose.',
    tags: ['Arduino', 'C++', 'IR sensors'],
    glyph: 'drop',
    links: [],
  },
  {
    title: 'ProtectTag',
    kind: 'Hardware + app · 2025',
    line: 'A wearable that detects falls with a three-stage algorithm and streams location, speed and geofence status to Firebase. The app shows a live map, sounds alerts, and reconfigures Wi-Fi and geofences remotely.',
    tags: ['ESP32', 'GPS', 'MPU6050', 'Firebase', 'Leaflet.js'],
    glyph: 'pin',
    links: [],
  },
  {
    title: 'Smart Irrigation',
    kind: 'Pure electronics · 2025',
    line: 'Waters plants from live soil-moisture readings using only analog sensors and IC logic. No microcontroller, no code.',
    tags: ['Analog sensors', 'IC logic', 'Circuit design'],
    glyph: 'sprout',
    links: [],
  },
  {
    title: 'School websites',
    kind: 'Web · 2024',
    line: 'A full site for Colegio de Muntinlupa, with announcements, student resources and responsive pages, and an accessible site for Cupang Elementary School.',
    tags: ['HTML', 'CSS', 'JavaScript', 'PHP', 'Node.js'],
    glyph: 'page',
    links: [
      { label: 'CDM live', url: 'https://neon1015.github.io/CDMwebsite/cdm.html' },
      { label: 'CDM code', url: 'https://github.com/NeoN1015/CDMwebsite' },
      { label: 'Cupang code', url: 'https://github.com/NeoN1015/CUPANG-ELEMENTARY-SCHOOL-' },
    ],
  },
]

export const practice = {
  blurb: 'Four disciplines, one practice. Each square in the grid is a tool I have shipped something with.',
  fields: [
    {
      title: 'Embedded & hardware',
      line: 'Sensors, boards and circuits: Arduino and ESP32 builds, fall detection, touchless dispensers, and circuits that work with no code at all.',
      tools: ['Arduino', 'ESP32', 'C / C++', 'Sensors', 'Circuit design', 'Proteus', 'Assembly', 'PlatformIO'],
    },
    {
      title: 'Full-stack web',
      line: 'Point of sale systems, dashboards and school sites, from the database to the button.',
      tools: ['React', 'JavaScript', 'PHP', 'Node.js', 'Tailwind', 'SQLite', 'MySQL', 'Firebase', 'Supabase'],
    },
    {
      title: 'Machine learning & data',
      line: 'CNN-LSTM models over physiological signals for my thesis, an autoencoder that watches my PC, and speech models that time karaoke lyrics.',
      tools: ['Python', 'TensorFlow', 'CNN-LSTM', 'Whisper', 'Demucs', 'MATLAB', 'Recharts', 'Leaflet.js'],
    },
    {
      title: 'Systems & networks',
      line: 'Windows and Android apps, Docker environments from my internship, plus networking and security groundwork.',
      tools: ['Docker', 'Git', 'Cisco PT', 'OSI & routing', 'Security', 'Java', 'C#', 'Tkinter', 'Figma'],
    },
  ],
}

export const experience = {
  role: 'Bioinformatics Engineering Intern',
  org: 'KE TEXH Solutions Inc.',
  place: 'Los Baños, Laguna',
  when: 'Jun – Jul 2026 · 300 hours',
  line: 'System architect, tester, code reviewer and debugger for the BioSentinel ASF platform. Built farm and animal registration and verification modules for SENAITE LIMS, configured Docker environments, and ran sprints under Scrum.',
}

export const taste = [
  { n: '01', cat: 'Game', title: 'Valorant', meta: 'Riot Games · tactical shooter', glyph: 'crosshair' },
  { n: '02', cat: 'Game', title: 'Mobile Legends', meta: 'Moonton · MOBA', glyph: 'lanes' },
  { n: '03', cat: 'Game', title: 'Phantom Blade Zero', meta: 'S-Game · action', glyph: 'blade' },
  { n: '04', cat: 'Film', title: 'Marvel', meta: 'Marvel Studios · anything Marvel', glyph: 'reel' },
]

// The notes map. x/y are positions on the plane in px; joined by a line in this order.
// p: [x, y] on the tall plane phones get (1000 × 2860), where the words stack top to bottom.
export const notes = [
  { x: 80, y: 70, p: [20, 60], glyph: 'wave', date: '2025 – now', tag: 'Thesis', title: 'Reading the body', body: 'PsycheScan: can heart rate and skin signals warn about stress before you notice it?' },
  { x: 1880, y: 110, p: [560, 410], glyph: 'net', date: 'Jun 2026', tag: 'Internship', title: '300 hours in Los Baños', body: 'Architecture, Docker and SENAITE LIMS for a livestock-health platform.' },
  { x: 760, y: 420, p: [500, 800], glyph: 'drop', date: '2026', tag: 'Build', title: 'Hands off', body: 'One IR sensor, one pump, zero touches.' },
  { x: 1040, y: 1070, p: [40, 1110], glyph: 'till', date: '2026', tag: 'Build', title: 'A till for the stall', body: 'SmartPOS for stores, then Stall Blotter for the street-food stall in my pocket.' },
  { x: 1880, y: 560, p: [240, 1480], glyph: 'chip', date: 'Sep 2026', tag: 'Bootcamp', title: 'A very small chip', body: 'IEEE Open Silicon TinyTapeout PH bootcamp. A side trip into silicon.' },
  { x: 382, y: 716, p: [640, 1760], glyph: 'pin', date: '2025', tag: 'Build', title: 'Falls, found', body: 'ProtectTag: an ESP32 that notices a fall and says where.' },
  { x: 1560, y: 1030, p: [40, 2480], glyph: 'sprout', date: '2025', tag: 'Build', title: 'No microcontroller allowed', body: 'Smart Irrigation, done with analog sensors and logic ICs only.' },
  { x: 1910, y: 1010, p: [600, 2480], glyph: 'page', date: '2022 – 2024', tag: 'Origin', title: 'Where it started', body: 'TVL-ICT in Quezon, then my first real sites for two schools.' },
]

export const notesWords = [
  { text: 'WHERE', x: 1080, y: 70, p: [330, 80] },
  { text: 'ARE', x: 200, y: 450, p: [60, 760] },
  { text: 'YOU', x: 1320, y: 640, p: [600, 1440] },
  { text: 'GOING?', x: 330, y: 1030, p: [240, 2140] },
]
