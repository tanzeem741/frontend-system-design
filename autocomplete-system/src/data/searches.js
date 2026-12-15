// Rich "entity" results, mirroring the examples in the article
// (Facebook, FasTrak, Faces...). High popularity so they rank first.
const ENTITIES = [
  { type: 'organization', text: 'Facebook', subtitle: 'Technology company · Menlo Park, CA', popularity: 900 },
  { type: 'organization', text: 'FasTrak', subtitle: 'Government office · San Francisco, CA', popularity: 700 },
  { type: 'musician', text: 'Faces', subtitle: 'Rock band', popularity: 650 },
  { type: 'television', text: 'Faces of COVID', subtitle: 'TV program', popularity: 600 },
  { type: 'television', text: 'Faces of Death', subtitle: 'Film series', popularity: 550 },
];

// Plain text query suggestions (Google style).
const CURATED_QUERIES = [
  'face', 'face id', 'face mask', 'face yoga', 'facetime', 'facial recognition',
  'facebook login', 'facebook marketplace', 'facebook messenger', 'facebook stock',
  'fact check', 'faq page design', 'fabric softener', 'fantasy football',
  'fashion trends 2026', 'fast food near me', 'farmers market near me',
];

const TOPICS = [
  'react hooks', 'python tutorial', 'pasta recipe', 'flight deals', 'weather today',
  'mortgage calculator', 'cheap hotels', 'yoga for beginners', 'electric cars',
  'home workout', 'job interview tips', 'stock market', 'travel insurance',
  'learn spanish', 'coffee shops', 'football scores', 'movie showtimes', 'pizza',
  'bike repair', 'gardening tips', 'pet adoption', 'tax filing', 'used laptops',
  'visa requirements', 'coding bootcamp', 'sourdough bread', 'meditation',
  'budget travel', 'resume template', 'cricket scores', 'solar panels',
  'language exchange', 'online courses', 'train tickets', 'smart home',
  'running shoes', 'wireless earbuds', 'standing desk', 'vegan recipes', 'ev charging',
];

const TEMPLATES = [
  (t) => t,
  (t) => `${t} near me`,
  (t) => `best ${t}`,
  (t) => `${t} 2026`,
];

const generated = TOPICS.flatMap((topic, i) =>
  TEMPLATES.map((template, k) => ({
    type: 'search',
    text: template(topic),
    popularity: (i * 31 + k * 57) % 100,
  })),
);

export const searches = [
  ...ENTITIES,
  ...CURATED_QUERIES.map((text, i) => ({ type: 'search', text, popularity: 400 + ((i * 13) % 100) })),
  ...generated,
];
