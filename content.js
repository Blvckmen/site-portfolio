/* Site portfolio template. Copyright (c) 2026 Daniel Obeng, danielobeng.dev. MIT licence. */
/* This is the only file you need to edit. Keep the quotes and commas where they are.
   Hobday & Daughter are made up, and so are their jobs. */
window.PORTFOLIO = {
  name: 'Hobday & Daughter',
  intro: 'We build houses, extensions and garden rooms in and around Skelby.',
  start: 'Scroll to build one',
  colour: '#D9F24B',                                 /* Buttons and markers */
  phone: '01632 960 118',
  email: 'hello@example.com',

  /* The first word, standing behind the trees. Short words look best: up to about 10 letters. */
  word: 'Hobday',

  /* The build. Each step belongs to a part of the film.
     from and to are where it starts and ends, out of 100. word stands behind the house. */
  steps: [
    { from: 5,  to: 15,  word: 'Dig',    title: 'Groundwork', takes: '2 weeks', text: 'We peg it out with you standing there, so you can walk through the rooms before there are any.' },
    { from: 16, to: 37,  word: 'Bricks', title: 'Brickwork',  takes: '5 weeks', text: 'Every wall is laid by the same two people. You\u2019ll choose the brick from a panel we build on site, not from a photo.' },
    { from: 38, to: 53,  word: 'Timber', title: 'Frame',      takes: '2 weeks', text: 'We cut the roof by hand. It takes three days longer and gives you a room up there instead of a loft.' },
    { from: 54, to: 68,  word: 'Slate',  title: 'Roof',       takes: '3 weeks', text: 'Once it\u2019s dry inside, the pace changes. This is when most people start sending us pictures of taps.' },
    { from: 69, to: 80,  word: 'Glass',  title: 'Windows and cladding', takes: '3 weeks', text: 'The big panes go in on one morning. Bring a flask, it\u2019s worth watching.' },
    { from: 81, to: 90,  word: 'Grass',  title: 'Outside',    takes: '1 week',  text: 'We lay the paths, turn the mud back into a garden and take every last pallet away.' },
    { from: 91, to: 100, word: 'Home',   title: 'Keys',       takes: 'After 16 weeks', text: 'We come back after the first winter to check it, whether or not you ring.' }
  ],

  /* Finished work. before is optional: with it, people can drag between the two pictures. */
  jobs: [
    { title: 'A barn that never was', place: 'Low Field, Skelby', year: '2026', text: 'A new house shaped like the barns around it. Brick below, larch above, and one very tall window facing the hills.', before: 'jobs/front-before.jpg', after: 'jobs/front-after.jpg', alt: 'A brick and larch house with a tall gable window' },
    { title: 'One room, all the light', place: 'Low Field, inside', year: '2026', text: 'The whole front wall slides open. The floor carries on outside at the same height, so nobody trips over the garden.', before: 'jobs/room-before.jpg', after: 'jobs/room-after.jpg', alt: 'A living room with a wall of glass' },
    { title: 'The kitchen wing', place: 'Low Field, east side', year: '2026', text: 'Low enough to keep next door\u2019s view, and warm enough to eat in without a jumper.', before: 'jobs/wing-before.jpg', after: 'jobs/wing-after.jpg', alt: 'A low brick wing with lights on at dusk' }
  ],
  details: [
    { picture: 'jobs/detail-brick.jpg', text: 'Handmade brick, lime mortar', alt: 'Close view of brickwork beside a window' },
    { picture: 'jobs/detail-roof.jpg', text: 'Slate, laid dry', alt: 'Slates on a steep roof' },
    { picture: 'jobs/detail-larch.jpg', text: 'Larch, left to go silver', alt: 'Vertical larch boards meeting a tall window' }
  ],

  questions: [
    { ask: 'What will it cost?', answer: 'We price it line by line, and you see every line. If something changes, you get the new figure before we lift a tool.' },
    { ask: 'When could you start?', answer: 'We take on two big jobs at a time. We\u2019ll tell you the real date, even if it sends you to someone else.' },
    { ask: 'Can we live there while you work?', answer: 'For an extension, usually yes. We seal the old house off and leave you a working kitchen until the last week we can.' },
    { ask: 'Do you do small jobs?', answer: 'Fridays are for small jobs: a wall, a step, a door that sticks.' }
  ],

  contact: { title: 'Tell us about yours', text: 'Ring Ama on site, any day before four. If you\u2019d rather write, send a photo of the place and one of something you like.', places: ['Skelby', 'Harrow Moss', 'Low Field', 'Threlby', 'East Marsh'] },

  /* The film. To use your own time-lapse, see the README. */
  film: { folder: 'film', frames: 90, sky: true, focus: 58 },
  /* A small "Design by Daniel Obeng" link at the bottom. Change true to false to remove it. */
  credit: true
};
