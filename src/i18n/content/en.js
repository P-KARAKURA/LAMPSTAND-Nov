// English copy for the home page and shared parts (header, footer, contact form).
// fr.js must keep exactly the same shape. Page copy for About and the pillars is in ../pages/.

const en = {
  meta: {
    title: 'Lampstand | Empowering Communities, Inspiring Change',
  },

  banner: {
    title: 'Santa Camp · December 19–21',
    text: 'Three days of fun for kids with Somewhere in Africa.',
    link: 'Learn more',
  },

  nav: {
    home: 'Home',
    about: 'About',
    pillars: 'Pillars',
    impact: 'Impact',
    stories: 'Stories',
    gallery: 'Gallery',
    contact: 'Contact',
    join: 'Join Us',
    openMenu: 'Open navigation',
    closeMenu: 'Close navigation',
    language: 'Language',
  },

  hero: {
    eyebrow: 'A community-rooted platform',
    titleLead: 'Empowering communities,',
    titleAccent: 'inspiring change.',
    text: 'Lampstand is where people develop what is within them, learn with others, express their ideas, and turn their growth into meaningful contribution.',
    primaryCta: 'Explore our work',
    secondaryCta: 'Partner with us',
    slideLabel: 'Show slide',
    slideAlts: [
      'Children from the community holding their books',
      'A HABLOCLASS learning circle',
      'Children smiling during a Lampstand activity',
    ],
  },

  about: {
    label: 'About Lampstand',
    title: 'Lighting ideas. Connecting stories. Creating opportunities.',
    lead: 'Lampstand grows from lived experience and a commitment to development.',
    body: 'We create spaces where people can discover what they already carry, develop it with others, express it, listen to one another, and turn learning and experience into something meaningful for their communities.',
    badgeYear: '2023',
    badgeText: 'HABLOCLASS began, and the community keeps growing.',
    imageAlt: 'Young people learning together at Lampstand',
    cta: 'Discover our story',
  },

  programs: {
    label: 'Our community ecosystem',
    title: 'Four ways of growing together',
    text: 'Learning, listening, creativity and storytelling, connected so people can develop themselves and contribute to their communities.',
    explore: 'Explore',
    cards: {
      habloclass: {
        step: 'Learn',
        title: 'HABLOCLASS',
        tagline: 'Learn. Practise. Teach back.',
        text: 'Communication, language, digital and technical skills, shared with others.',
        link: 'Explore HABLOCLASS',
      },
      somewhere: {
        step: 'Tell',
        title: 'Somewhere in Africa',
        tagline: 'Listen. Document. Tell.',
        text: 'African cultures and everyday resilience, through photography and stories.',
        link: 'Explore Somewhere in Africa',
      },
      arts: {
        step: 'Create',
        title: 'Creative Arts & Photography',
        tagline: 'Ideas into expression.',
        text: 'Painting, media, visual arts and design to express identity.',
        link: 'Explore Creative Arts',
      },
      teaTable: {
        step: 'Connect',
        title: 'Tea Table',
        tagline: 'Conversations & ideas.',
        text: 'Sit together, listen, and turn conversation into shared understanding.',
        link: 'Explore Tea Table',
      },
    },
  },

  happening: {
    label: 'Happening now',
    title: 'Come and join us',
    text: 'HABLOCLASS meets every day of the week, and Somewhere in Africa is preparing a Santa Camp for children.',
    hoursTitle: 'HABLOCLASS opening hours',
    hoursSub: 'Learn, practise and teach back, together.',
    eventTag: 'Somewhere in Africa · December 19–21',
    eventCta: 'Get the details',
  },

  quote: {
    text: 'Sometimes, the first step toward creating an opportunity is simply giving people a place to talk about possibilities.',
    cite: 'Tea Table · Lampstand',
  },

  impact: {
    label: 'Our journey',
    title: 'What we learn together, we give back together.',
    text: 'What one person discovers, develops or creates can become useful for someone else. We turn personal growth into shared possibilities.',
    cta: 'Discover our stories',
    // value: number shown with a count-up animation (numbers from the current site).
    stats: [
      {
        value: 150,
        title: 'Connected Pillars',
        text: 'Learning, listening, creative expression, and storytelling working together as one ecosystem.',
      },
      {
        value: 200,
        title: 'HABLOCLASS Since',
        text: 'A continuing community learning journey that began in 2023 and continues to develop through practice and peer learning.',
      },
      {
        value: 450,
        title: 'Shared Direction',
        text: 'Helping our community to discover what is within them, develop it together, and turn growth into meaningful contribution.',
      },
    ],
  },

  stories: {
    label: 'Our stories',
    title: 'Stories from people, places & experiences',
    seeAll: 'See all stories',
    readMore: 'Read story',
    // Placeholder stories: replace the text when the real stories are ready.
    items: [
      {
        category: 'Voices of the community',
        title: 'Every voice has a story',
        text: 'Creating spaces for individuals to share their journeys, culture and aspirations in their own authentic voices.',
        imageAlt: 'A HABLOCLASS learning circle',
      },
      {
        category: 'Stories of resilience',
        title: 'Creating through challenges',
        text: 'People who learn, create and adapt from the circumstances around them.',
        imageAlt: 'A smiling child',
      },
      {
        category: 'Somewhere in Africa',
        title: 'Life beyond the headlines',
        text: 'Everyday moments that reveal realities often missed by the wider world.',
        imageAlt: 'A boat on Lake Kivu',
      },
    ],
  },

  gallery: {
    label: 'Somewhere in Africa',
    title: 'Seen through our lens',
    link: 'Open the gallery',
    alt: 'Photo from Somewhere in Africa',
  },

  getInvolved: {
    label: 'Get involved',
    title: 'Your ideas. Your voice. Your impact.',
    text: 'Lampstand grows through people who learn, teach, listen, create and share. There is a place for you in the ecosystem.',
    cards: [
      {
        title: 'Partner with us',
        text: 'Develop joint programs, share resources and create sustainable opportunities together.',
        link: 'Become a partner',
      },
      {
        title: 'Join a Tea Table',
        text: 'Sit with us to exchange ideas, explore perspectives and turn conversation into action.',
        link: 'Host or attend',
      },
      {
        title: 'Share your story',
        text: "Work with our photography and media initiatives to document your community's narrative.",
        link: 'Share your story',
      },
    ],
  },

  contact: {
    label: 'Get in touch',
    title: "Let's build something together",
    text: 'Have a question, a proposal, or want to partner with Lampstand? Send us a message.',
    nameLabel: 'Full name',
    name: 'Your full name',
    emailLabel: 'Email',
    email: 'you@example.com',
    interest: "I'm interested in",
    // value is what arrives in the inbox; keep it the same in every language.
    interests: [
      { value: 'Organizational Partnership (RLO/NGO/ASBL)', label: 'Partnership', pillar: '' },
      { value: 'Habloclass & Digital Skills', label: 'HABLOCLASS', pillar: 'habloclass' },
      { value: 'Somewhere in Africa / Storytelling', label: 'Somewhere in Africa', pillar: 'somewhere' },
      { value: 'Creative Arts & Photography', label: 'Creative Arts', pillar: 'arts' },
      { value: 'Tea Table Conversations', label: 'Tea Table', pillar: 'teaTable' },
    ],
    messageLabel: 'Message',
    message: 'Tell us about your project, idea, or message...',
    submit: 'Send message',
    sending: 'Sending...',
    success: 'Message sent successfully! We will get back to you soon.',
    error: 'Something went wrong. Please try again in a moment.',
    whatsappLabel: 'WhatsApp',
    whatsappCta: 'Chat with us',
  },

  contactPage: {
    label: 'Get in touch',
    title: "Let's build something together",
    text: 'Have a question, a proposal, or want to partner with Lampstand? Send us a message, or reach us directly on WhatsApp.',
    hoursLabel: 'HABLOCLASS opening hours',
    eventLabel: 'Santa Camp',
    eventText: 'December 19–21 · 3 days of fun for kids with Somewhere in Africa.',
    eventLink: 'Learn more',
  },

  footer: {
    description: 'A community-rooted platform connecting learning, storytelling, creativity and conversation.',
    explore: 'Explore',
    exploreLinks: {
      about: 'About us',
      pillars: 'Our pillars',
      impact: 'Impact',
      stories: 'Stories',
      gallery: 'Gallery',
      contact: 'Contact',
    },
    pillars: 'Pillars',
    newsletter: {
      title: 'Stay in the loop',
      text: 'News from Lampstand, now and then.',
      placeholder: 'Your email',
      button: 'Subscribe',
      success: 'Thank you! You are on the list.',
      error: 'That did not work. Please try again.',
    },
    social: 'Lampstand on',
    rights: 'All rights reserved.',
    motto: 'Lighting ideas. Creating impact.',
  },

  galleryPage: {
    label: 'Gallery',
    title: 'Paintings & photography from our community.',
    text: 'Work by the people of Lampstand: paintings and art, and photographs of the people and places we meet.',
    all: 'All',
    pieces: 'pieces',
    filterLabel: 'Show',
    shareLabel: 'Artists & photographers',
    shareTitle: 'Would you like your work shown here?',
    shareText: 'Send us your paintings, art or photographs, and tell us the story behind them.',
    shareCta: 'Share your work',
  },

  notFound: {
    title: 'Page not found',
    text: "We couldn't find the page you were looking for.",
    back: 'Back to home',
  },
}

export default en
