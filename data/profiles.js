// Every claim here has a row in private/sources.md. Nothing invented.
const AGE = null; // filled in once Sean confirms it
const CITY = 'Philadelphia';

const base = { age: AGE, city: CITY };

export const profiles = [
  {
    ...base,
    id: 'philosopher',
    headline: 'Sean, the one with the philosophy degree',
    photos: ['photos/philosopher-1.jpg', 'photos/philosopher-2.jpg'],
    prompts: [
      { q: 'Credentials', a: 'Philosophy degree, Boston University, class of 2010.' },
      { q: 'Most recent pilgrimage', a: "Went to Edinburgh for the Fringe and visited David Hume's grave. Of course." },
      { q: 'Claim to fame', a: 'Thanked in the acknowledgements of a Cambridge University Press book on the philosophy of perception.' },
    ],
    opener: 'Okay, philosophy degree. Is free will real, and are you free Thursday?',
  },
  {
    ...base,
    id: 'backpacker',
    headline: 'Sean, the one who disappears into the woods',
    photos: ['photos/backpacker-1.jpg', 'photos/backpacker-2.jpg'],
    prompts: [
      { q: 'On weekends', a: 'Backpacking. Tent, sleeping pad, water filter, the lot.' },
      { q: 'I also film it', a: "There's a YouTube channel. It's called Solguud." },
      { q: 'Trail standards', a: 'My packing list includes shampoo, conditioner and hair ties.' },
    ],
    opener: 'I hear you bring conditioner backpacking. I have questions.',
  },
  {
    ...base,
    id: 'historian',
    headline: "Sean, the one who's at a museum right now",
    photos: ['photos/historian-1.jpg', 'photos/historian-2.jpg', 'photos/historian-3.jpg'],
    prompts: [
      { q: 'Recent solo outings', a: 'The American Swedish Historical Museum and the Museum of the American Revolution, eight days apart.' },
      { q: 'In my headphones', a: "A history podcast. I've followed the same one for a couple of years and I recommend it to people by email." },
      { q: 'A big night out', a: 'A history lecture at the Library Company of Philadelphia. Doors at 5:30.' },
    ],
    opener: 'Which museum are you taking me to first?',
  },
  {
    ...base,
    id: 'phillies',
    headline: 'Sean, the one with Phillies season tickets',
    photos: ['photos/phillies-1.jpg'],
    prompts: [
      { q: 'Commitment level', a: 'Phillies season ticket holder.' },
      { q: 'Off-season behavior', a: 'Bought more Phillies tickets in November. Then again in December.' },
    ],
    opener: 'Phillies season tickets? Go on.',
  },
  {
    ...base,
    id: 'dinosaur',
    headline: 'Sean, the one who grew up in a dinosaur pit',
    photos: ['photos/dinosaur-1.jpg', 'photos/dinosaur-2.jpg'],
    prompts: [
      { q: 'As a teenager', a: 'Volunteered in the dinosaur pit at the Academy of Natural Sciences and pieced broken fossils back together in the lab.' },
      { q: 'As a college student', a: 'Spent a summer there stuffing birds for the bird collection.' },
      { q: 'Rare flex', a: "I've seen the drawers full of Audubon's birds." },
    ],
    opener: 'You stuffed birds for a museum?? Explain.',
  },
  {
    ...base,
    id: 'editor',
    headline: 'Sean, the one who will proofread your texts',
    photos: ['photos/editor-1.jpg', 'photos/editor-2.jpg'],
    prompts: [
      { q: 'Day job', a: 'Medical editor. I check clinical documents for the pharmaceutical industry, line by line.' },
      { q: 'Fair warning', a: 'I edit to the AMA Manual of Style.' },
      { q: 'Also on the resume', a: 'German and Latin.' },
    ],
    opener: 'Hi Sean. Please review this message for errors: your cute.',
  },
  {
    ...base,
    id: 'brother',
    headline: 'Sean, the best man',
    photos: ['photos/brother-1.jpg'],
    prompts: [
      { q: 'Family role', a: 'Older brother. I taught him to count to ten, and later the alphabet.' },
      { q: 'On the record', a: 'My brother and I never fight. I said so in my best man speech.' },
      { q: 'How we grew up', a: 'Playing hacky sack and discussing the problem of free will.' },
    ],
    opener: 'Hacky sack and free will. Which one are you better at?',
  },
  {
    ...base,
    id: 'music',
    headline: 'Sean, the one at the show',
    photos: ['photos/music-1.jpg', 'photos/music-2.jpg'],
    prompts: [
      { q: 'A normal week', a: 'Two shows in two nights: Bob Lanzetti of Snarky Puppy, then Low Cut Connie at Union Transfer.' },
      { q: 'Music education', a: 'My younger brother taught me music theory.' },
    ],
    opener: 'Two shows in two nights? Take me to the third.',
  },
  {
    ...base,
    id: 'builder',
    headline: 'Sean, the one who builds things for fun',
    photos: ['photos/builder-1.jpg', 'photos/builder-2.jpg'],
    prompts: [
      { q: 'Latest project', a: 'An options trading simulator. Just for fun.' },
      { q: 'Side project', a: "Land Story. I research the history of people's homes and the land under them, and write it up." },
      { q: 'For a friend', a: 'A complete dataset of Snapple Real Facts, numbers 1 to 2280.' },
    ],
    opener: 'I need the history of my building and one Snapple fact.',
  },
  {
    ...base,
    id: 'coffee',
    headline: 'Sean, the regular',
    photos: ['photos/coffee-1.jpg', 'photos/coffee-2.jpg'],
    prompts: [
      { q: 'Routine', a: 'Same coffee shop, almost every morning.' },
      { q: 'Some mornings', a: 'A second coffee shop, twenty minutes after the first.' },
      { q: 'Weekends', a: 'Coffee, then a museum.' },
    ],
    opener: 'Coffee? You clearly know a place.',
  },
  {
    ...base,
    id: 'frogs',
    headline: 'Sean, the one who studied tree frogs',
    photos: ['photos/frogs-1.jpg', 'photos/frogs-2.jpg'],
    prompts: [
      { q: 'In college', a: 'Research technician on a study of how red-eyed tree frogs hatch.' },
      { q: 'Also studied', a: 'Biology, as a minor.' },
      { q: 'From the high school resume', a: 'Varsity cross country. Scuba diving.' },
    ],
    opener: 'Tell me one thing about red-eyed tree frogs.',
  },
  {
    ...base,
    id: 'quidditch',
    headline: 'Sean, the one who brought Quidditch to college',
    photos: ['photos/quidditch-1.jpg', 'photos/quidditch-2.jpg'],
    prompts: [
      { q: 'In college', a: 'Adapted Quidditch from Harry Potter for inter-university matches and summer camps.' },
      { q: 'After college', a: 'Founded and ran a Philosophy Cafe.' },
    ],
    opener: 'Seeker, keeper, or chaser?',
  },
];
