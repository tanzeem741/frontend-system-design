import { makeAvatar } from './avatar.js';

const FIRST = [
  'Aarav', 'Abigail', 'Adrian', 'Aisha', 'Akira', 'Alejandro', 'Amara', 'Anders',
  'Beatriz', 'Benedikt', 'Camila', 'Chen', 'Chidi', 'Daniela', 'Dmitri', 'Elena',
  'Emeka', 'Fabian', 'Faith', 'Farah', 'Fatima', 'Gabriel', 'Hana', 'Hiroshi',
  'Imani', 'Ingrid', 'Javier', 'Kavya', 'Kofi', 'Laila', 'Liam', 'Mateo',
  'Mei', 'Nadia', 'Olivia', 'Priya', 'Rafael', 'Sofia', 'Tariq', 'Yusuf',
];

const LAST = [
  'Okafor', 'Nakamura', 'Fernandez', 'Fahey', 'Larsen', 'Mukherjee', 'Silva', 'Kowalski',
  'Haddad', 'Oyelaran', 'Tanaka', 'Rossi', 'Petrov', 'Nguyen', 'Andersson', 'Mensah',
  'Castillo', 'Ibrahim', 'Schmidt', 'Kim', 'Patel', 'Moreau', 'Santos', 'Abdi',
  'Johansson', 'Reyes', 'Banerjee', 'Costa', 'Yamamoto', 'Farouk', 'Novak', 'Adeyemi',
  'Lindqvist', 'Romero', 'Gupta', 'Dubois', 'Hossain', 'Ferrari', 'Bianchi', 'Eriksen',
];

const ROLES = [
  'Software Engineer', 'Product Designer', 'Photographer', 'Chef', 'Architect',
  'Cardiologist', 'High School Teacher', 'Marine Biologist', 'Journalist', 'Pianist',
  'Civil Engineer', 'Barista',
];

// Deterministic thinning: 40 x 40 = 1600 combinations -> exactly 400 people.
export const people = [];
FIRST.forEach((first, i) => {
  LAST.forEach((last, j) => {
    if ((i * 3 + j * 5) % 4 !== 0) return;
    const text = `${first} ${last}`;
    people.push({
      type: 'person',
      text,
      subtitle: ROLES[(i + j) % ROLES.length],
      image: makeAvatar(text, (i * 37 + j * 11) % 360),
      popularity: (i * 37 + j * 91) % 100,
    });
  });
});
