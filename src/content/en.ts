/**
 * All visible copy (English). Business facts (prices, lengths, phone, links) live in
 * src/config/site.config.ts — never write them here.
 * A heading is split in `lead` + `accent`; the accent renders in italic blue.
 */
export interface RichHeading {
  lead: string;
  accent: string;
  tail?: string;
}

export const nav = [
  { id: 'direction', label: 'Direction' },
  { id: 'offerings', label: 'Offerings' },
  { id: 'sessions', label: 'A session' },
  { id: 'about', label: 'About' },
  { id: 'faq', label: 'FAQ' },
] as const;

export const header = {
  cta: 'Book a free session',
  menuOpen: 'Open menu',
  menuClose: 'Close menu',
  skipLink: 'Skip to content',
};

export const hero = {
  eyebrow: 'Spiritual direction · Online & in Quincy, MA',
  heading: { lead: 'A quiet place to', accent: 'listen to your life.' } satisfies RichHeading,
  body: 'Unhurried companionship, one-to-one or in a small group, for noticing how God, the Sacred, or Mystery may be moving in your days. All faiths, no faith, and everything in between are welcome.',
  primaryCta: 'Book a free first session',
  secondaryCta: 'Message on WhatsApp',
  controls: {
    label: 'Hero video and music',
    musicOn: 'Play calm music',
    musicOff: 'Pause music',
    videoPause: 'Pause video',
    videoPlay: 'Play video',
  },
};

export const quickAccess = {
  label: 'Ways to begin',
  items: [
    {
      key: 'whatsapp',
      title: 'Message on WhatsApp',
      body: 'The simplest way to ask a question or find a time together.',
    },
    {
      key: 'sms',
      title: 'Send a text',
      body: 'Prefer SMS or iMessage? Text the same number and Jennifer will reply.',
    },
    {
      key: 'free',
      title: 'Free first session',
      body: 'A gentle first conversation to meet and sense whether it feels right.',
    },
    {
      key: 'calendar',
      title: 'See open times',
      body: 'Choose a time that suits you in the calendar further down this page.',
    },
  ],
} as const;

export const direction = {
  eyebrow: 'What it is',
  heading: { lead: 'A companion for the', accent: 'inner life' } satisfies RichHeading,
  body: [
    'A spiritual guide listens with you. The aim is not to give answers or tell you what to believe, but to help you pay attention to your own experience: your prayer, your doubts, your longings, your ordinary days.',
  ],
  whenTitle: 'People often come when',
  when: [
    'prayer or practice has gone quiet or dry',
    'a decision is asking for discernment',
    'loss or change has shaken old certainties',
    'they want to go deeper, and not alone',
  ],
  therapyTitle: 'It is different from therapy',
  therapy:
    'Spiritual direction does not diagnose or treat mental health conditions. Many people see both a therapist and a spiritual guide, and Jennifer can suggest a referral when other care would help.',
};

export const offerings = {
  eyebrow: 'Offerings',
  heading: { lead: 'Find the way of meeting', accent: 'that suits you' } satisfies RichHeading,
  free: 'Free',
  priceLabel: 'Price',
  lengthLabel: 'Length',
  items: [
    {
      key: 'freeSession',
      title: 'Free first session',
      format: 'Online or in person',
      body: 'A no-pressure conversation to meet, ask your questions and sense whether we are a good fit.',
      cta: 'Book the free session',
    },
    {
      key: 'individual',
      title: 'Individual sessions',
      format: 'Online, one-to-one by video',
      body: 'Regular, unhurried time to notice what is stirring in your life, at a rhythm that works for you.',
      cta: 'Book an individual session',
    },
    {
      key: 'group',
      title: 'Group circles',
      format: 'Online, small group',
      body: 'Shared listening and reflection with a few others, held with care and confidentiality.',
      cta: 'Ask about group circles',
    },
    {
      key: 'inPerson',
      title: 'In person in Quincy',
      format: 'Quincy, Massachusetts',
      body: 'Meet face to face, for those who prefer to sit together in the same room.',
      cta: 'Ask about meeting in person',
    },
  ],
} as const;

export const interlude = {
  label: 'A pause',
  heading: {
    lead: 'Take one slow breath.',
    accent: 'Let your shoulders drop.',
  } satisfies RichHeading,
  body: 'This is the pace we keep together.',
};

export const sessionFlow = {
  eyebrow: 'A session',
  heading: { lead: 'What happens when', accent: 'we meet' } satisfies RichHeading,
  intro: 'Every session is different, but most follow a gentle rhythm.',
  steps: [
    {
      label: 'Opening',
      title: 'Settling',
      body: 'We begin with a moment of quiet, a reading or a prayer, whichever suits you.',
    },
    {
      label: 'Most of the time',
      title: 'Sharing',
      body: 'You speak about what is stirring. There is no need to prepare or to sound spiritual.',
    },
    {
      label: 'Along the way',
      title: 'Noticing',
      body: 'Jennifer asks gentle questions and leaves space for whatever surfaces.',
    },
    {
      label: 'Closing',
      title: 'Carrying it out',
      body: 'We name anything you want to stay with until next time, and close quietly.',
    },
  ],
};

export const about = {
  eyebrow: 'Your guide',
  heading: { lead: 'Meet', accent: 'Jennifer' } satisfies RichHeading,
  photoAlt: 'Jennifer smiling outdoors on a sunny day, wearing a scarf and a light jacket',
  bio: [
    'Jennifer is a spiritual guide who meets people online and in Quincy, Massachusetts. Her way of keeping company is unhurried: she listens closely, asks gentle questions and leaves room for silence, so you can notice what is already stirring in your life.',
    'People of every faith, of no faith, and everyone in between are welcome to sit with her just as they are.',
  ],
  practiceTitle: 'How Jennifer works',
  practice: [
    'Confidential conversations, within the limits set by law and safety',
    'No agenda: your beliefs and your own language lead the way',
    'A referral to other care whenever it would serve you better',
  ],
};

export const booking = {
  eyebrow: 'Book',
  heading: { lead: 'Find a time', accent: 'that works for you' } satisfies RichHeading,
  body: 'Pick an open time below. If nothing fits, send a message and Jennifer will find a time with you.',
  calendlyTodo: 'Calendly link — add it to calendlyUrl in src/config/site.config.ts',
  iframeTitle: 'Booking calendar',
  openExternally: 'Open the calendar in a new tab',
  noTimeFits: 'Nothing fits? Message on WhatsApp',
  loading: 'Loading calendar…',
};

export const contact = {
  eyebrow: 'Contact',
  heading: { lead: 'Begin with a', accent: 'conversation' } satisfies RichHeading,
  body: 'Write a few lines, or reach out directly. Sessions are online or in person in Quincy, MA.',
  channels: {
    whatsapp: 'WhatsApp',
    sms: 'Text message',
    email: 'Email',
  },
  form: {
    nameLabel: 'Your name',
    messageLabel: 'What brings you here?',
    preferenceLabel: 'How would you like to meet?',
    preferences: [
      'Free first session',
      'Individual sessions',
      'Group circles',
      'In person in Quincy',
    ],
    submit: 'Write the email',
    submitHint:
      'This opens your email app with your note ready to send. Nothing is stored on this site.',
    whatsappAlt: 'Send it on WhatsApp instead',
    errors: {
      nameRequired: 'Please add your name.',
      messageRequired: 'Please write a few words.',
      messageTooShort: 'A few more words would help.',
    },
    emailSubject: 'Spiritual direction: a first note',
  },
};

export const faq = {
  eyebrow: 'Questions',
  heading: { lead: 'Answers to', accent: 'common questions' } satisfies RichHeading,
  items: [
    {
      q: 'Do I need to belong to a religion?',
      a: 'No. You are welcome with a settled faith, a changing one, or none. We use the language that feels natural to you.',
    },
    {
      q: "What if I don't know what to talk about?",
      a: 'That is very common. We can begin with silence, or with something small from your week.',
    },
    {
      q: 'Is what I share confidential?',
      a: 'Yes, within the limits set by law and safety, such as a risk of serious harm. We go over this together at the first meeting.',
    },
    {
      q: 'Do you meet in person?',
      a: 'Yes. Sessions happen online by video, or in person in Quincy, Massachusetts.',
    },
    {
      q: 'How long does spiritual direction last?',
      a: 'As long as it is helpful. Every so often we pause to ask whether it still is.',
    },
  ],
};

export const footer = {
  tagline: 'Spiritual direction, online and in Quincy, MA.',
  crisis:
    'Spiritual direction is not a crisis service. If you are in crisis in the US, call or text 988. In an emergency, call 911.',
  navTitle: 'Explore',
  contactTitle: 'Contact',
  photoCredits: 'Photos from Unsplash by',
  videoCredit: 'Video by',
  videoSource: 'on Pexels.',
  musicCredit: 'Music:',
  performedBy: 'performed by',
};

export const floatingWhatsApp = 'Message Jennifer on WhatsApp';
