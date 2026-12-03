// Copy for the Grain54 home page.
import processingImg from '../assets/project-processing.jpg';
import storageImg from '../assets/project-storage.jpg';
import coldChainImg from '../assets/project-cold-chain.jpg';
import mechanisationImg from '../assets/project-mechanisation.jpg';

// Icons are stroke paths in a 24×24 box.
export const capabilities = [
  { label: 'Institutional capital mobilisation', icon: ['M4 20V14M10 20V9M16 20V12M22 20V5'] },
  {
    label: 'Agro-industrial finance',
    icon: ['M12 3l9 5-9 5-9-5 9-5z', 'M3 13l9 5 9-5', 'M3 17.5l9 5 9-5'],
  },
  {
    label: 'Partner-bank delivery',
    icon: ['M3 21h18M5 21V10M10 21V10M14 21V10M19 21V10M2 10l10-6 10 6z'],
  },
  {
    label: 'Trade and market access',
    icon: ['M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z'],
    circle: true,
  },
];

export const projects = [
  {
    title: 'Integrated processing hubs',
    text: 'Mills and factories that turn local harvests into products, and steady income for the farmers who grow them.',
    image: processingImg,
    position: 'center 35%',
    fallback: '#3A4A3A',
  },
  {
    title: 'Storage and aggregation networks',
    text: 'Silos and collection centres that cut harvest losses and give smallholders a reliable place to sell.',
    image: storageImg,
    position: 'center 30%',
    fallback: '#4A3F36',
  },
  {
    title: 'Cold chain and export corridors',
    text: 'Packhouses and logistics that carry African produce to regional and global buyers.',
    image: coldChainImg,
    position: 'center 35%',
    fallback: '#3B4A5C',
  },
  {
    title: 'Mechanisation at scale',
    text: 'Modern equipment that raises yields and creates skilled jobs in rural economies.',
    image: mechanisationImg,
    position: 'center 45%',
    fallback: '#3F4A2E',
  },
];

export const workSteps = [
  {
    title: 'Originate',
    text: 'We identify transformative agribusiness projects, working directly with governments, partner banks and industry.',
  },
  {
    title: 'Structure',
    text: 'We shape each opportunity into an investment-ready transaction, with risk, returns and governance defined from the start.',
  },
  {
    title: 'Mobilise',
    text: 'We bring together development finance, impact, pension, sovereign and private capital, aligned with national priorities.',
  },
  {
    title: 'Deliver',
    text: 'We deploy capital through local partner banks and track performance and impact over time.',
  },
];

export const impacts = [
  {
    sdgs: [2, 9],
    title: 'Stronger agricultural value chains',
    text: 'Connecting farmers, processors and markets to create reliable demand.',
  },
  {
    sdgs: [5, 8],
    title: 'Quality jobs and livelihoods',
    text: 'Creating skilled employment and economic opportunities for women and youth.',
  },
  {
    sdgs: [2, 12],
    title: 'Reduced post-harvest losses',
    text: 'Better storage, processing and logistics to preserve agricultural value.',
  },
  {
    sdgs: [8, 9],
    title: 'African value addition',
    text: 'Expanding local processing, industrial capacity and regional agricultural trade.',
  },
];

export const esgPillars = [
  {
    label: 'Environmental',
    text: 'Climate resilience, sustainable agriculture and efficient use of land, water and energy.',
  },
  {
    label: 'Social',
    text: 'Quality employment, gender inclusion, community engagement and shared economic opportunities.',
  },
  {
    label: 'Governance',
    text: 'Ring-fenced structures, accountable oversight, responsible capital deployment and transparent reporting.',
  },
];

// Official UN SDG colours.
export const sdgGoals = [
  { n: 1, name: 'No poverty', color: '#E5243B' },
  { n: 2, name: 'Zero hunger', color: '#DDA63A' },
  { n: 5, name: 'Gender equality', color: '#FF3A21' },
  { n: 8, name: 'Decent work and economic growth', color: '#A21942' },
  { n: 9, name: 'Industry, innovation and infrastructure', color: '#FD6925' },
  { n: 12, name: 'Responsible consumption and production', color: '#BF8B2E' },
  { n: 13, name: 'Climate action', color: '#3F7E44' },
  { n: 17, name: 'Partnerships for the goals', color: '#19486A' },
];

export const enquirerTypes = [
  'Institutional investor',
  'Development finance institution',
  'Financial institution',
  'Agribusiness',
  'Government or public institution',
  'ECA or equipment maker',
  'Global buyer',
  'Other',
];
