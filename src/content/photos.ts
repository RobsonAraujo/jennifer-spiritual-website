/**
 * Free photos from Unsplash (Unsplash License: free for commercial use, credit appreciated).
 * Swap any of them by changing `path` (the "photo-..." part of images.unsplash.com URLs).
 * No stock faces that could pass for Jennifer: people appear only as hands, from behind or
 * as a small group. Her real portrait (About) is the only face on the site.
 */
export interface PhotoAsset {
  path: string;
  alt: string;
  credit: { name: string; url: string };
}

export const photos = {
  teaHands: {
    path: 'photo-1621850204256-a84f9acbc5e9',
    alt: 'Hands holding a warm cup of tea against a soft grey sweater',
    credit: {
      name: 'Farzad Mohamadi',
      url: 'https://unsplash.com/photos/person-holding-white-ceramic-mug-JvMt4fFgta4',
    },
  },
  mistyTrees: {
    path: 'photo-1759434192768-fe3facebd5f6',
    alt: 'Misty morning over a river, bare trees mirrored in calm water',
    credit: {
      name: 'Jonny Gios',
      url: 'https://unsplash.com/photos/misty-morning-landscape-with-bare-trees-and-river-reflections-8mTgxXVpGGI',
    },
  },
  sharedCup: {
    path: 'photo-1784584780166-7044c4b29b94',
    alt: 'Two people outdoors, one passing a small cup to the other',
    credit: {
      name: 'Karori Production',
      url: 'https://unsplash.com/photos/two-people-exchanging-a-small-cup-outdoors-nOrD2yQyGP8',
    },
  },
  laptopTea: {
    path: 'photo-1543652437-15ae836b33e3',
    alt: 'A laptop and a warm cup on white bedsheets in soft morning light',
    credit: {
      name: 'Sincerely Media',
      url: 'https://unsplash.com/photos/macbook-beside-teacup-with-latte-zw8t5aMmJQQ',
    },
  },
  groupCircle: {
    path: 'photo-1778694276944-66df489166e6',
    alt: 'A small group sitting together in a bright room, meditating',
    credit: {
      name: 'Romain Gal',
      url: 'https://unsplash.com/photos/group-meditating-in-a-bright-modern-room-b1D2DGMMv2k',
    },
  },
  twoChairs: {
    path: 'photo-1637245048732-adf1a547835e',
    alt: 'Two armchairs facing each other in a bright room with a plant between them',
    credit: {
      name: 'Leuchtturm Entertainment',
      url: 'https://unsplash.com/photos/a-living-room-with-two-chairs-and-a-plant-U2H4Br0_NLs',
    },
  },
  // "What happens when we meet": one bright photo per step, crossfading as the steps light up
  sessionSettling: {
    path: 'photo-1625698486695-eca3412bb1a9',
    alt: 'A single white mug on a white table in quiet morning light',
    credit: {
      name: 'Brunxs',
      url: 'https://unsplash.com/photos/white-ceramic-mug-on-white-table-25YXQr5_IdU',
    },
  },
  sessionSharing: {
    path: 'photo-1604881991405-b273c7a4386a',
    alt: 'Two people talking over coffee at a white table, only their hands and cups in view',
    credit: {
      name: 'Priscilla Du Preez',
      url: 'https://unsplash.com/photos/a-couple-of-people-sitting-at-a-table-with-cups-of-coffee-3gAiajAfjXI',
    },
  },
  sessionNoticing: {
    path: 'photo-1604881991108-a3a35673b7c4',
    alt: 'At a white table, one person holds a cup while the other listens, hands folded and still',
    credit: {
      name: 'Priscilla Du Preez',
      url: 'https://unsplash.com/photos/person-holding-black-ceramic-mug-gFgKa_ftMOE',
    },
  },
  sessionCarrying: {
    path: 'photo-1582137490248-c53207ec5602',
    alt: 'Hands writing in an open blank notebook',
    credit: {
      name: 'Kelly Sikkema',
      url: 'https://unsplash.com/photos/person-writing-on-white-paper-xcvXS6wDCAY',
    },
  },
} satisfies Record<string, PhotoAsset>;

export type PhotoKey = keyof typeof photos;
