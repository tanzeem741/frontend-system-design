const PLACES = [
  ['Bengaluru', 'India'], ['Berlin', 'Germany'], ['Barcelona', 'Spain'],
  ['Bangkok', 'Thailand'], ['Buenos Aires', 'Argentina'], ['Cairo', 'Egypt'],
  ['Cape Town', 'South Africa'], ['Chicago', 'Illinois, USA'], ['Copenhagen', 'Denmark'],
  ['Dubai', 'United Arab Emirates'], ['Dublin', 'Ireland'], ['Edinburgh', 'Scotland'],
  ['Faro', 'Portugal'], ['Fargo', 'North Dakota, USA'], ['Fairbanks', 'Alaska, USA'],
  ['Fabriano', 'Italy'], ['Faisalabad', 'Pakistan'], ['Fairfield', 'Iowa, USA'],
  ['Florence', 'Italy'], ['Frankfurt', 'Germany'], ['Geneva', 'Switzerland'],
  ['Hanoi', 'Vietnam'], ['Helsinki', 'Finland'], ['Hong Kong', 'China'],
  ['Istanbul', 'Türkiye'], ['Jakarta', 'Indonesia'], ['Johannesburg', 'South Africa'],
  ['Kyoto', 'Japan'], ['Lagos', 'Nigeria'], ['Lima', 'Peru'], ['Lisbon', 'Portugal'],
  ['London', 'United Kingdom'], ['Los Angeles', 'California, USA'], ['Madrid', 'Spain'],
  ['Manila', 'Philippines'], ['Melbourne', 'Australia'], ['Mexico City', 'Mexico'],
  ['Mumbai', 'India'], ['Munich', 'Germany'], ['Nairobi', 'Kenya'],
  ['New Delhi', 'India'], ['New York', 'New York, USA'], ['Oslo', 'Norway'],
  ['Paris', 'France'], ['Prague', 'Czechia'], ['Reykjavik', 'Iceland'],
  ['Rio de Janeiro', 'Brazil'], ['Rome', 'Italy'], ['San Francisco', 'California, USA'],
  ['Santiago', 'Chile'], ['Seoul', 'South Korea'], ['Singapore', 'Singapore'],
  ['Stockholm', 'Sweden'], ['Sydney', 'Australia'], ['Taipei', 'Taiwan'],
  ['Tokyo', 'Japan'], ['Toronto', 'Canada'], ['Vancouver', 'Canada'],
  ['Vienna', 'Austria'], ['Warsaw', 'Poland'], ['Zurich', 'Switzerland'],
];

export const locations = PLACES.map(([city, region], i) => ({
  type: 'location',
  text: city,
  subtitle: `City · ${region}`,
  popularity: (i * 29) % 100,
}));
