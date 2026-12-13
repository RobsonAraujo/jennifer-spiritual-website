/**
 * Free photos from Unsplash (Unsplash License: free for commercial use, credit appreciated).
 * Swap any of them by changing `path` (the "photo-..." part of images.unsplash.com URLs).
 */
export interface PhotoAsset {
  path: string;
  alt: string;
  credit: { name: string; url: string };
}

export const photos = {
  heroLake: {
    path: 'photo-1571564756948-51c10b7f058e',
    alt: 'A still lake at dawn under a pale blue sky, trees reflected in the water',
    credit: {
      name: 'Eugene Lagunov',
      url: 'https://unsplash.com/photos/body-of-water-dD7wg5G28hY',
    },
  },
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
    path: 'photo-1674049406289-28f07e897fa6',
    alt: 'A woman at a bright desk with a laptop, holding a cup of tea',
    credit: {
      name: 'Bermix Studio',
      url: 'https://unsplash.com/photos/a-woman-sitting-at-a-desk-with-a-laptop-and-a-cup-of-coffee-T1JKAour2Lo',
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
  candle: {
    path: 'photo-1640095889747-2090ee12fa7d',
    alt: 'A single lit candle on a wooden table in soft window light',
    credit: {
      name: 'Sixteen Miles Out',
      url: 'https://unsplash.com/photos/a-lit-candle-sitting-on-top-of-a-wooden-table-oDfeFV-Y2v0',
    },
  },
} satisfies Record<string, PhotoAsset>;

export type PhotoKey = keyof typeof photos;
