export const SITE = {
  businessName: 'Deccan Desk',
  founderName: 'Krishna',
  whoWeHelp: 'Real estate brokers',
  businessKindWord: 'brokerage',
  city: 'Hyderabad',
  bookingUrl: 'https://cal.com/krishna-k-xsbxdr/auranreality-sales-agent',
} as const;

export interface ChatMessage {
  id: string;
  sender: 'buyer' | 'bot';
  text: string;
  time: string;
}

export interface ChatTabScenario {
  id: string;
  tabLabel: string;
  serviceTitle: string;
  contactLabel: string;
  messages: ChatMessage[];
}

export const HERO_CHAT_TABS: ChatTabScenario[] = [
  {
    id: 'night-reply',
    tabLabel: 'Night Reply Fix',
    serviceTitle: 'The Night Reply Fix',
    contactLabel: 'Kondapur Buyer',
    messages: [
      {
        id: 'nr-1',
        sender: 'buyer',
        text: 'Hi, saw your Kondapur 3BHK listing. When is possession and what is the base quote?',
        time: '10:42 PM',
      },
      {
        id: 'nr-2',
        sender: 'bot',
        text: 'Good evening. Handover is scheduled for the end of this year, and I have sent the current quote sheet below.',
        time: '10:42 PM',
      },
      {
        id: 'nr-3',
        sender: 'buyer',
        text: 'Great, can we visit the sample flat tomorrow morning?',
        time: '10:43 PM',
      },
      {
        id: 'nr-4',
        sender: 'bot',
        text: 'Yes, morning slots are open. Our broker will call you first thing tomorrow to confirm your gate pass.',
        time: '10:43 PM',
      },
    ],
  },
  {
    id: 'written-with-you',
    tabLabel: 'Written With You',
    serviceTitle: 'Custom Buyer Replies',
    contactLabel: 'Kokapet Buyer',
    messages: [
      {
        id: 'wy-1',
        sender: 'buyer',
        text: 'Are east-facing flats still open in the Kokapet tower?',
        time: '9:18 PM',
      },
      {
        id: 'wy-2',
        sender: 'bot',
        text: 'Yes, east-facing 3BHK units are open on the mid floors. Floor plans and facing options are attached.',
        time: '9:18 PM',
      },
      {
        id: 'wy-3',
        sender: 'buyer',
        text: 'Does the quote cover car parking and club charges?',
        time: '9:19 PM',
      },
      {
        id: 'wy-4',
        sender: 'bot',
        text: 'Yes, covered parking and club charges are included in the breakdown you asked for.',
        time: '9:19 PM',
      },
    ],
  },
  {
    id: 'hands-off',
    tabLabel: 'Hands-Off Desk',
    serviceTitle: 'Always-On WhatsApp Desk',
    contactLabel: 'Tellapur Buyer',
    messages: [
      {
        id: 'ho-1',
        sender: 'buyer',
        text: 'Looking for a ready-to-move villa near Financial District for my parents.',
        time: '11:05 PM',
      },
      {
        id: 'ho-2',
        sender: 'bot',
        text: 'We have ready villa options in Tellapur and Gopanpally. Are you planning a visit this weekend?',
        time: '11:05 PM',
      },
      {
        id: 'ho-3',
        sender: 'buyer',
        text: 'Saturday around 11 AM works for us.',
        time: '11:06 PM',
      },
      {
        id: 'ho-4',
        sender: 'bot',
        text: 'Noted for Saturday morning. You are booked in for a callback so we can line up both site tours.',
        time: '11:06 PM',
      },
    ],
  },
];

export const MARQUEE_ROW_ONE = [
  'The Night Reply Fix',
  'Price & Possession Answers',
  'Written With You',
  'Checked Before Launch',
];

export const MARQUEE_ROW_TWO = [
  'For Real estate brokers',
  'Hyderabad',
  'Runs on your WhatsApp',
];

export interface ChangeCard {
  id: string;
  iconName: 'moon' | 'file-check' | 'message-square-reply';
  heading: string;
  body: string;
}

export const WHAT_CHANGES_CARDS: ChangeCard[] = [
  {
    id: 'card-night-reply',
    iconName: 'moon',
    heading: 'You stop losing late-night buyers to the next broker',
    body: 'When a buyer messages after hours about price or possession dates, your WhatsApp answers right away so they stay with you.',
  },
  {
    id: 'card-written-together',
    iconName: 'file-check',
    heading: 'You answer a few questions once and check every reply',
    body: 'We write the buyer answers with you in your own words. You review and approve everything before it goes live.',
  },
  {
    id: 'card-hands-off',
    iconName: 'message-square-reply',
    heading: 'Your WhatsApp desk keeps running while you focus on visits',
    body: 'Once it goes live, the bot handles incoming price and handover questions on its own so you wake up to warm enquiries.',
  },
];

export interface SampleBuild {
  id: string;
  title: string;
  imageSrc: string;
  imageAlt: string;
  badgeTitle: string;
  badgeMessage: string;
  badgeTime: string;
  whatYouGet: string;
  whatChanges: string;
}

export const SAMPLE_BUILDS: SampleBuild[] = [
  {
    id: 'build-1',
    title: 'Instant Price & Possession Replies',
    imageSrc: '/images/work-1.jpg',
    imageAlt: 'Front desk associate at a Hyderabad real estate office smiling while checking a smartphone',
    badgeTitle: 'Buyer enquiry · Kondapur',
    badgeMessage: 'Quote and possession date sent on WhatsApp.',
    badgeTime: 'Just now',
    whatYouGet:
      'A WhatsApp bot trained on your active listings that answers buyer questions on pricing sheets and possession timelines the moment they ask.',
    whatChanges:
      'Buyers get clear answers instead of silence overnight, so they book their site visit with you instead of calling another broker.',
  },
  {
    id: 'build-2',
    title: 'Your Answers, Written & Checked With You',
    imageSrc: '/images/work-2.jpg',
    imageAlt: 'Hyderabad real estate broker standing by a sunlit window checking messages on his phone between meetings',
    badgeTitle: 'Ready for your review',
    badgeMessage: 'Drafted replies for Kokapet and Tellapur listings.',
    badgeTime: 'Approved',
    whatYouGet:
      'A short guided onboarding where you answer a few simple questions once, we write the replies with you, and you test every message before launch.',
    whatChanges:
      'You never have to write bot scripts alone, and nothing goes out to your buyers until it sounds exactly how you talk.',
  },
  {
    id: 'build-3',
    title: 'Warm Buyers Handed Over Ready to Meet',
    imageSrc: '/images/work-3.jpg',
    imageAlt: 'Happy homebuyers walking out of a modern Hyderabad real estate office with phone in hand',
    badgeTitle: 'Site visit request',
    badgeMessage: 'Buyer asked for a Saturday morning walkthrough.',
    badgeTime: 'Morning queue',
    whatYouGet:
      'Clean WhatsApp handover notes summarizing what the buyer asked about so you step straight into confirming the call or site visit.',
    whatChanges:
      'You spend your day closing buyers who already have the price and possession facts, instead of repeating the basics from scratch.',
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Book your free audit call',
    body: 'Pick a time that suits you. We look at how buyer messages arrive on your WhatsApp today and where enquiries slip away.',
  },
  {
    step: '02',
    title: 'Get your plan',
    body: 'You leave the call with a clear plan for your brokerage, what to automate first, and a clear price for your setup.',
  },
  {
    step: '03',
    title: 'We set it up on your WhatsApp',
    body: 'You answer a few questions once, we write the replies with you, you check it, and then the system does the rest.',
  },
];

export const AUDIT_OUTCOMES = [
  {
    title: 'Where you lose buyers today',
    body: 'A plain look at the evening and weekend WhatsApp gaps where buyers move on to the next broker.',
  },
  {
    title: 'What to automate first',
    body: 'Which price, floor plan, and possession replies to turn on first for your active Hyderabad projects.',
  },
  {
    title: 'A clear price for your business',
    body: 'Exact setup scope and cost tailored to your brokerage, with nothing hidden.',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'Who is this for?',
    answer:
      'Deccan Desk is built for real estate brokers in Hyderabad who receive buyer enquiries on WhatsApp and want price and possession questions answered the moment a buyer asks.',
  },
  {
    question: 'What does it cost?',
    answer:
      'It depends on your business. We go through your enquiry flow and give you a clear plan and a price on the free audit call.',
  },
  {
    question: 'What do you set up?',
    answer:
      'We set up The Night Reply Fix on your WhatsApp. You answer a few questions once, we write the buyer answers with you, you check everything before it goes live, and the system handles the rest.',
  },
  {
    question: 'How do I start?',
    answer:
      'Book your free audit call using any button on this page. You leave the 1:1 call with a plan to grow your brokerage with AI, and we handle the setup once you are ready.',
  },
];
