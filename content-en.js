const ADVENT_DATA = {
  // General site settings
  settings: {
     // Mode enabled on first visit:
    // true — recruiter mode (all windows can be opened at once)
    // false — strict date-based mode (only days that have arrived can be opened)
    unlockAllByDefault: true,
    // Calendar month for date verification (12 = December, 11 = November, etc.)
    targetMonth: null,
    // Header text above the title
    badge: "ADVENT PORTFOLIO // 2026"
  },

  // Information about you (header and footer)
  profile: {
    name: "Nina Ostrovskaia",
    role: "Senior QA / Quality Engineering",
    bio: "20+ years in IT and testing. I explore product quality at the intersection of technology, user experience, and teamwork. I enjoy complex challenges, strong specialists, and situations where I need to figure out how everything really works. Open the windows — here is my professional experience and a little bit about me outside of work.",
    skills: [
      "Quality Engineering",
      "Manual & Exploratory Testing",
      "Test Automation",
      "TypeScript",
      "WebdriverIO",
      "Scala",
      "API & Integration Testing",
      "Requirements Analysis",
      "Cross-team Collaboration",
      "Product Quality"
    ],
    contacts: [
      { label: "Setka", url: "https://setka.ru/users/798caf1e-7d71-4003-ae21-1bc0a3d44fc8" },
      { label: "Telegram", url: "https://t.me/NinaOs" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/ostrovskaia-nina/" },
      { label: "GitHub", url: "https://github.com/nostrovskaia/" },
      { label: "Email", url: "mailto:nv-o@yandex.ru" },
      { label: "Resume PDF", url: "./resume-en.pdf" },
    ],
    footerNote: "Quality is not a final check, but a way of thinking about the product. Open to interesting professional challenges."
  },

  // 31 calendar cards.
  // The linkText and linkUrl fields are optional.
  days: [
    {
      day: 1,
      tag: "Introduction",
      title: "Tester yesterday. What's next?",
      text: "I'm Nina. I've been in IT for over 20 years, most of that time in testing. However, I've always been interested not just in finding defects, but in understanding the product as a whole: why it is built the way it is, how decisions impact the user, and what helps a team deliver a truly high-quality result.",
      linkText: "",
      linkUrl: ""
    },
    {
      day: 2,
      tag: "Experience",
      title: "20+ years is not just tenure",
      text: "Over these years, products, technologies, tools, teams, and development methods have changed. The very perception of the testing role has changed too. My experience is a combination of technical practice, a product mindset, communication, and the ability to navigate complex systems.",
      linkText: "",
      linkUrl: ""
    },
    {
      day: 3,
      tag: "Professional Principle",
      title: "Quality doesn't start at the testing stage",
      text: "For me, quality cannot simply be checked at the end of development. It is shaped earlier: when the team discusses requirements, makes architectural decisions, agrees on system behavior, and understands the consequences of changes.",
      linkText: "",
      linkUrl: ""
    },
    {
      day: 4,
      tag: "Technical Experience",
      title: "Automation in TypeScript",
      text: "At JettyCloud, I worked with UI automation using TypeScript and WebdriverIO. For me, automation is not a collection of scripts for the sake of numbers, but a way to make feedback on the product's state faster and more reliable.",
      linkText: "",
      linkUrl: ""
    },
    {
      day: 5,
      tag: "For Friends",
      title: "I have a life outside of Jira",
      text: "It includes traveling, theaters, museums, books, music, and the sea. I enjoy exploring new places and figuring out how things work — whether it's a digital product, an old city, or a musical instrument.",
      linkText: "ADVENT PORTFOLIO",
      linkUrl: "https://nostrovskaia.github.io/31-days-of-me/?lang=en"
    },
    {
      day: 6,
      tag: "Technical Experience",
      title: "More than just interfaces",
      text: "My practice includes backend testing using Scala and C#. I enjoy looking at a system from different angles rather than limiting myself to what is visible in the browser.",
      linkText: "",
      linkUrl: ""
    },
    {
      day: 7,
      tag: "Systems Thinking",
      title: "When a system hides behind a button",
      text: "The user sees an interface. Behind it, there may be services, events, integrations, queues, and complex dependencies. In my work, I've had to dive into the context of Kafka, Kubernetes, and gRPC to understand the system and ask the right questions.",
      linkText: "",
      linkUrl: ""
    },
    {
      day: 8,
      tag: "Technical Experience",
      title: "DSL — another language for talking to the system",
      text: "I participated in developing and using a Scala-based DSL for automation. This experience helps me view testing tools not as a black box, but to understand how the language itself, its abstractions, and its limitations are structured.",
      linkText: "",
      linkUrl: ""
    },
    {
      day: 9,
      tag: "Tools",
      title: "Tools are a means, not an identity",
      text: "My toolkit has included Git, Mixpanel, TypeScript, WebdriverIO, Scala, and other tools. However, I don't measure professionalism by the number of technologies on a list. It's more important to understand what problem a tool solves and where its capabilities end.",
      linkText: "",
      linkUrl: ""
    },
    {
      day: 10,
      tag: "Working with Requirements",
      title: "Five teams — one context",
      text: "On one project, I worked with requirements across five teams. In such an environment, it is important not just to test an isolated task, but to understand dependencies, consistency of decisions, and how a change in one part of the product affects others.",
      linkText: "",
      linkUrl: ""
    },
    {
      day: 11,
      tag: "Communication",
      title: "Asking questions is part of engineering work",
      text: "I collaborated with developers, product managers, and other team members, including on API and frontend behavior issues. A good question during the discussion phase is sometimes more useful than a long list of defects after implementation.",
      linkText: "",
      linkUrl: ""
    },
    {
      day: 12,
      tag: "For Friends",
      title: "My musical instrument is the gusli",
      text: "I play two types of gusli: helmet-shaped and wing-shaped. I use a pick, plucking, arpeggios, and various techniques with both hands. For me, music is a way to unwind, explore structure, and gradually find my own voice.",
      linkText: "",
      linkUrl: ""
    },
    {
      day: 13,
      tag: "User Experience",
      title: "Accessibility is not a decorative option",
      text: "I advocated for attention to accessibility. Interface accessibility is not an extra checkbox on a list, but an integral part of product quality and respect for the people who use it.",
      linkText: "",
      linkUrl: ""
    },
    {
      day: 14,
      tag: "Product Mindset",
      title: "Testing beyond mere compliance with requirements",
      text: "You can implement everything strictly according to specifications and still end up with an inconvenient product. That's why it's important for me to look at the user scenario as a whole, spot contradictions, and discuss with the team not only 'does it work,' but 'does it solve the problem.'",
      linkText: "",
      linkUrl: ""
    },
    {
      day: 15,
      tag: "Professional Evolution",
      title: "From verification to product impact",
      text: "Over time, it became important for me to get involved earlier: analyzing requirements, discussing solutions, spotting risks before implementation, and helping the team align on quality. I don't want to limit my professional role to a narrow view of testing.",
      linkText: "",
      linkUrl: ""
    },
    {
      day: 16,
      tag: "Teamwork",
      title: "Quality is a team responsibility",
      text: "Testing shouldn't be an isolated island where finished work is handed over in hopes of getting release approval. I prefer collaboration where developers, the product team, and QA discuss quality together.",
      linkText: "",
      linkUrl: ""
    },
    {
      day: 17,
      tag: "Exploratory Approach",
      title: "I enjoy figuring out the unknown",
      text: "Incomplete documentation, complex system behavior, ambiguous requirements — these aren't reasons to stop immediately. I love piecing together the picture from observations, questions, experiments, and technical details, gradually turning the unknown into a clear model.",
      linkText: "",
      linkUrl: ""
    },
    {
      day: 18,
      tag: "Engineering Culture",
      title: "Testing is also a conversation about risks",
      text: "Not all checks are equally important, and not every risk can be eliminated. It is important for me to help the team understand what exactly we tested, what remained outside the scope of testing, and what the consequences of a decision might be.",
      linkText: "Here you can take a look at what I’ve been learning.",
      linkUrl: "./tests.html"
    },
    {
      day: 19,
      tag: "For Friends",
      title: "Three years of traveling",
      text: "I spent about three years traveling around the world. It was a huge experience in organizing life independently, adapting to new environments, and discovering different cultures. Now I especially enjoy combining curiosity about the world with professional challenges.",
      linkText: "",
      linkUrl: ""
    },
    {
      day: 20,
      tag: "Learning",
      title: "Learning doesn't mean starting from scratch",
      text: "I am interested in expanding my professional toolkit: exploring new technologies, researching AI, and studying product and analytical approaches. Years of experience do not eliminate the need to learn — rather, they provide more context for new knowledge.",
      linkText: "This page is checked by automated tests with every commit.",
      linkUrl: "https://nostrovskaia.github.io/engineering-lab/?lang=en"
    },
    {
      day: 21,
      tag: "Perspective on AI",
      title: "AI changes tools, not the need for thinking",
      text: "Automation and AI are transforming familiar development and testing processes. For me, the key question isn't whether a tool will replace a specific task, but how engineering roles, accountability for quality, and ways of verifying results will evolve.",
      linkText: "",
      linkUrl: ""
    },
    {
      day: 22,
      tag: "Professional Principle",
      title: "A strong team matters more than a fancy title",
      text: "I am drawn to complex tasks, strong specialists, and an environment where I can influence outcomes and grow. A job title itself matters less to me than real authority, the scale of challenges, and the opportunity to add value.",
      linkText: "",
      linkUrl: ""
    },
    {
      day: 23,
      tag: "What I'm Looking For",
      title: "The next chapter",
      text: "I am considering Senior QA, Quality Engineer, and adjacent roles at the intersection of product quality, engineering, and product operations. It is important for me to find challenges where my technical experience and systems thinking are in demand.",
      linkText: "",
      linkUrl: ""
    },
    {
      day: 24,
      tag: "Work Environment",
      title: "I need more than just a job",
      text: "I am looking for a professional environment with meaningful challenges, respectful collaboration, the opportunity to discuss decisions, and ownership of results. For me, work is also a way of professional self-realization.",
      linkText: "My Resume",
      linkUrl: "./resume-en.pdf"
    },
    {
      day: 25,
      tag: "For Friends",
      title: "Theater, museums, and architecture",
      text: "In a new city, the first things I want to see are major museums, attend a play or concert, and take in the architecture. For me, culture is not a backdrop to travel, but a way to get to know a place and its people.",
      linkText: "ADVENT PORTFOLIO",
      linkUrl: "https://nostrovskaia.github.io/31-days-of-me/?lang=en"
    },
    {
      day: 26,
      tag: "Personal Project",
      title: "Why I made this calendar",
      text: "A standard resume poorly conveys the depth of professional experience and how a person thinks. I wanted to create a different format for getting acquainted: a bit of a game, a bit of an exhibition, a bit of a portfolio. At the same time, it was a chance to test an idea in practice — from concept to a working website.",
      linkText: "How I run this project on GitHub",
      linkUrl: "https://github.com/nostrovskaia/"
    },
    {
      day: 27,
      tag: "My Approach",
      title: "Understand first, improve second",
      text: "I favor an exploratory approach: not rushing to fix the first visible symptom of a problem, but getting to the bottom of the root causes, constraints, and consequences. This applies to products, processes, and teamwork alike.",
      linkText: "",
      linkUrl: ""
    },
    {
      day: 28,
      tag: "Quick Facts",
      title: "A few facts about me",
      text: "20+ years in IT. Experience in frontend and backend testing. Automation in TypeScript, Scala, and C#. Interest in product quality and systems thinking. Gusli, traveling, theater, and constant curiosity about how everything works.",
      linkText: "",
      linkUrl: ""
    },
    {
      day: 29,
      tag: "Open Question",
      title: "What can I bring to the team?",
      text: "Technical depth in testing, attention to user scenarios, a habit of asking questions, and the ability to connect details with the big picture. However, this is best seen on real tasks — let's discuss yours.",
      linkText: "",
      linkUrl: ""
    },
    {
      day: 30,
      tag: "Contacts",
      title: "Let's stay in touch",
      text: "If my approach to quality and engineering work resonates with you, I would be glad to have a professional conversation. We can discuss your team's challenges, my experience, or potential collaboration.",
      linkText: "My Contacts",
      linkUrl: "https://t.me/NinaOs"
    },
    {
      day: 31,
      tag: "Finale",
      title: "Good work starts with a good conversation",
      text: "Thank you for looking behind the doors. This calendar is not an attempt to fit an entire career onto one page, but an invitation to get acquainted a little more closely. If you are looking for someone who enjoys diving into the product and helping the team build quality solutions, let's talk.",
      linkText: "Contact Me",
      linkUrl: "https://t.me/NinaOs"
    }
  ]
};

