import type { Dictionary } from "./config";
import enSubpages from "./subpages.en";

/** English copy, served at "/en". Mirrors the shape of pl.tsx. */
const en: Dictionary = {
  lang: "en",
  ogLocale: "en_GB",

  meta: {
    title: "PION.ier - a mobile hydroponic micro-laboratory for education",
    description:
      "PION.ier is a mobile hydroponic micro-laboratory with a complete set of educational materials. We roll it out in schools, institutions and local communities - together with local governments and business partners.",
  },

  ids: {
    top: "top",
    about: "about",
    audience: "use-cases",
    cooperation: "partnership",
    process: "how-we-work",
    solution: "solution",
    materials: "materials",
    results: "results",
    team: "team",
    contact: "contact",
  },

  skipLink: "Skip to content",

  header: {
    home: "PION.ier - home page",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    navLabel: "Main navigation",
    nav: {
      about: "About",
      audience: "Use cases",
      cooperation: "Partnership",
      solution: "Solution",
      results: "Results",
    },
    cta: "Become a partner",
    languageLabel: "Language",
  },

  alt: {
    fundingLogos: "European Funds for Social Development, Co-funded by the European Union, SENSE, Greenowacje",
    heroTower: "Drawing of a hydroponic tower with plants",
    heroLabTent: "Grow tent with two hydroponic towers, LED lighting and fans",
    heroClassroom: "A PION.ier station set up in a classroom next to the desks",
    aboutWorkshop: "Drawing of students working together on equipment at a table",
    solutionTwoTowers: "Two PION.ier hydroponic towers with plants in a grow tent under an LED lamp",
    solutionDiagram: "Diagram of a hydroponic tower: nutrient solution is pumped up and flows back down to the tank",
    solutionPlants: "Close-up of plants growing in a hydroponic tower",
    solutionCorridor: "A PION.ier grow tent set up in a school corridor",
    galleryCuttings: "Gloved hands preparing seedlings",
    galleryBaskets: "Plants being placed in hydroponic net pots",
    galleryMeasurements: "Measuring the nutrient solution with a meter",
    galleryRoots: "Plants with visible root systems laid out on a table",
    contactGroup: "Drawing of a group of people gathered around a grow tent",
  },

  hero: {
    eyebrow: "PION.ier series · Social and educational innovation",
    title: "Environmental education you can see, measure and grow",
    lead: "PION.ier is a mobile hydroponic micro-laboratory with a complete set of educational materials. We roll it out in schools, institutions and local communities - together with local governments and business partners.",
    primary: "Work with us",
    secondary: "Explore the solution",
    asideTitle: "Equipment and materials in one",
    asideText:
      "A hydroponic tower, lighting, a grow tent and 6 modules: from background knowledge and lesson plans to assembly instructions.",
    captionLab: "The PION.ier micro-laboratory in a school",
    captionClassroom: "The station fits in an ordinary classroom",
  },

  about: {
    eyebrow: "About the project",
    title: "Why was PION.ier created?",
    paragraphs: [
      "Students learn definitions about the environment, climate and biodiversity, but rarely get the chance to make their own observations, analyse data and draw their own conclusions.",
      "Educators work under a heavy organisational load. There is too little time to prepare materials and hands-on activities that require specialist facilities.",
      "PION.ier combines a hydroponic micro-laboratory with ready-made lesson plans, instructions and tools - in a model that can be rolled out in different types of institutions, according to their needs and budget.",
    ],
    quote: "“Knowledge stops being a set of definitions and becomes the result of your own experience.”",
    cta: "Meet the team and the story",
    meta: [
      {
        label: "Authors",
        value: <strong>Edyta Mebratu, Aleksandra Traczuk, Katarzyna Cichecka</strong>,
      },
      {
        label: "Incubator",
        value: (
          <>
            <strong>Greenowacje</strong> - an idea generator for “green” innovations
          </>
        ),
      },
      {
        label: "Research Module",
        value: (
          <>
            prepared with the <strong>University of Agriculture in Krakow</strong>
          </>
        ),
      },
    ],
  },

  audience: {
    eyebrow: "Use cases",
    title: "Who is PION.ier for?",
    intro:
      "The system components and materials can be used together or separately, with the scope of the roll-out tailored to each institution.",
    rows: [
      {
        title: "Schools and educational institutions",
        text: "Hands-on science education without preparing everything from scratch. We also provide documentation that supports implementing an educational innovation at school (Polish Education Law, Art. 1(18)).",
        points: [
          "10 lesson plans with worksheets",
          "research experiments for students",
          "materials that help deliver the core curriculum",
        ],
        cta: "Let's talk about a roll-out",
      },
      {
        title: "Local governments and public bodies",
        text: "A tool for delivering local educational, environmental and social strategies.",
        points: [
          "roll-outs in units run by local authorities",
          "projects financed from public funds and grants",
          "results that can be monitored",
        ],
        cta: "Let's run a project together",
      },
      {
        kicker: "A direction we want to develop",
        title: "Rehabilitation and youth care institutions",
        text: "Growing plants as a space for practical learning, engagement and responsibility.",
        points: [
          "hands-on classes in ecology and growing",
          "teamwork and shared care for the crop",
          "a pilot designed together with the institution",
        ],
        cta: "Propose a pilot",
      },
      {
        title: "Business - CSR and ESG",
        text: (
          <>
            <strong>A company doesn’t have to use the system to become a partner.</strong> It funds a roll-out in an
            institution chosen together with us.
          </>
        ),
        points: [
          "sponsoring equipment for institutions",
          "employee volunteering during assembly and growing",
          "documented educational activities",
        ],
        cta: "Become a partner",
      },
    ],
  },

  cooperation: {
    eyebrow: "Partnership",
    title: "Let's run a project together",
    intro: [
      "We tailor the scope of cooperation to the institution's needs, organisational capacity and budget - from a single station to a programme across many sites.",
      "Choose the path that fits your organisation. Each one starts with a conversation.",
    ],
    caption: "Ways of working with PION.ier",
    rowTogether: "What we can do together",
    rowFunding: "Funding",
    rowSupport: "Support",
    paths: [
      {
        name: "A. Local governments and public institutions",
        sub: "roll-outs in public units",
        together: "Roll-outs in public units, educational and environmental projects, local partnerships",
        funding: "Public funds and grants",
        support: "Project concept and budget",
        cta: "Let's talk about a roll-out",
      },
      {
        name: "B. Business",
        sub: "funding roll-outs",
        together: "Funding roll-outs in institutions, CSR projects and ESG initiatives, community partnerships",
        funding: "CSR budget, equipment sponsorship",
        support: "Employee volunteering, documentation of activities",
        cta: "Become a PION.ier partner",
      },
      {
        name: "C. Institutions and organisations",
        sub: "using PION.ier",
        together: "Purchase or roll-out of the system, tailoring the solution, educational materials",
        funding: "Own budget or a funding partner",
        support: "Roll-out support, training and workshops within an agreed scope",
        cta: "Let's run a project together",
      },
    ],
    recommendEyebrow: "We recommend",
    recommendText: "The system components can be rolled out together or independently - starting with a single station.",
    costsEyebrow: "Other institutions",
    costsNote: "Work somewhere that isn't on the list? See how we can roll out PION.ier with you.",
  },

  process: {
    eyebrow: "How we work together",
    title: "From the first conversation to the first harvest",
    intro: "We tailor every stage to the institution or partner - from a single station to a programme across many sites.",
    steps: [
      {
        title: "Conversation and needs assessment",
        text: "We get to know the institution, its audience and the conditions on site.",
      },
      {
        title: "Choosing the solution",
        text: "We select the equipment version and the modules that make sense for the place.",
      },
      {
        title: "Concept and budget",
        text: "Scope, schedule and budget - also as a basis for talks with a funding partner.",
      },
      {
        title: "Roll-out",
        text: "Assembly with the institution's team, first plantings and system start-up.",
      },
      { title: "Education and evaluation", text: "Classes, experiments and documenting the results." },
    ],
    bannersTitle: "Want to go deeper?",
    banners: [
      {
        eyebrow: "Offer and roll-out",
        title: "We run the whole project",
        text: "From choosing the equipment to workshops and reports - and we help find funding.",
        cta: "See the offer",
      },
      {
        eyebrow: "Cooperation",
        title: "Let's develop PION.ier together",
        text: "Universities, organisations, technology and funding partners - see where we can work together.",
        cta: "Propose a collaboration",
      },
    ],
  },

  solution: {
    eyebrow: "Solution",
    title: "A micro-laboratory that fits in a single room",
    lead: "A modular, mobile education and research station for year-round hydroponic growing and experiments in controlled conditions.",
    cta: "Explore the ready-to-use kit",
    photoCaption: "Two PION.ier towers with LED lighting and ventilation.",
    colElement: "Component",
    colFunction: "Function",
    elements: [
      ["Hydroponic tower", "25 plant sites, soil-free growing thanks to a circulating nutrient solution"],
      ["Full-spectrum LED lighting", "light for photosynthesis regardless of outdoor conditions"],
      ["Grow tent", "a controlled space: light, temperature, humidity"],
      ["Ventilation", "air exchange and stable conditions"],
      ["Aeration", "more oxygen for the root system"],
      ["Safety components", "extension leads, fixings, cable routing"],
    ],
    note: "The kit comes with two hydroponic towers.",
    detailCaptions: [
      "A pump pushes the nutrient solution to the top of the tower, and it flows back down to the tank.",
      "Plants grow without soil, and their roots have constant access to water and minerals.",
      "The station is mobile - it can stand in a classroom or in a corridor.",
    ],
  },

  materials: {
    eyebrow: "Education and materials",
    title: "The equipment is only the beginning",
    intro:
      "The key part of PION.ier is a complete set of handbooks, lesson plans, instructions and tools. Students start with the Knowledge Module, teachers with the Operations and Education Modules.",
    requestCta: "Request the e-book",
    comingSoon: "Coming soon",
    carouselLabel: "E-books in the PION.ier series",
    carouselPrev: "Previous e-book",
    carouselNext: "Next e-book",
    carouselGoTo: "Go to e-book",
    carouselSwipeHint: "Swipe to see more",
    /** Request-page slug for each cover, in the same order as `covers`. */
    coverSlugs: [
      "przewodnik",
      "modul-wiedzy",
      "modul-operacyjny",
      "modul-techniczny",
      "modul-jst",
      "modul-badawczy",
      "modul-edukacyjny",
    ],
    covers: [
      { num: "Guide", alt: "Cover: Guide, PION.ier series (in Polish)", audience: "To get started", desc: "a map of the whole ecosystem" },
      {
        num: "Module 1",
        alt: "Cover: Knowledge Module, module 1 of 6 (in Polish)",
        audience: "For students",
        desc: "hydroponics, biodiversity, green jobs",
      },
      {
        num: "Module 2",
        alt: "Cover: Operations Module, module 2 of 6 (in Polish)",
        audience: "For teachers",
        desc: "roles, organisation, planting",
      },
      {
        num: "Module 3",
        alt: "Cover: Technical Module, module 3 of 6 (in Polish)",
        audience: "For assemblers",
        desc: "4 assembly manuals",
      },
      {
        num: "Module 4",
        alt: "Cover: Local Government Module, module 4 of 6 (in Polish)",
        audience: "For local government and business",
        desc: "roll-out models, costs",
      },
      {
        num: "Module 5",
        alt: "Cover: Research Module, module 5 of 6 (in Polish)",
        audience: "For researchers",
        desc: "3 experiment protocols",
      },
      {
        num: "Module 6",
        alt: "Cover: Education Module, module 6 of 6 (in Polish)",
        audience: "For teachers",
        desc: "10 lesson plans",
      },
    ],
    lessonsTitle: "Sample lesson plans",
    lessons: [
      "The future of food production - is traditional farming enough?",
      "Hydroponics - how does growing plants without soil work?",
      "Companion planting in hydroponic systems",
      "Smart farming and IoT - how does data help manage a crop?",
    ],
    lessonsMore: "plus 6 more lesson plans in the Education Module",
    packTitle: "In the package",
    pack: [
      { value: "3", text: "experiment protocols: nutrient solution, light, aeration" },
      { value: "7", text: "animated assembly and growing instructions" },
      { value: "QR", text: "materials linked together and available online" },
      { value: "CC BY 4.0", text: "open licence - the materials can be shared" },
    ],
    galleryCaptions: [
      "Preparing the seedlings",
      "Plants in net pots",
      "Measuring the nutrient solution",
      "Observing the root system",
    ],
  },

  results: {
    eyebrow: "Research and results",
    title: "PION.ier in numbers",
    intro:
      "The figures come from the project documentation. We will add the market research and testing results once the pilot is complete.",
    stats: [
      { value: "25", text: "plant sites in every tower" },
      { value: "6", text: "content modules" },
      { value: "10", text: "lesson plans with worksheets" },
      { value: "3", text: "experiment protocols" },
    ],
    statsPilot: [
      { value: "5", text: "schools in the pilot" },
      { value: "5", text: "educators taking part" },
      { value: "150", text: "students reached" },
      { value: "6", text: "months of testing underway" },
    ],
  },

  team: {
    eyebrow: "Team and partners",
    title: "The people and institutions behind PION.ier",
    photoNote: "[Photo or outline]",
    role: "co-author of the PION.ier modules",
    partners: [
      {
        label: "Incubator",
        value: (
          <>
            <strong>Greenowacje</strong> - an idea generator for “green” innovations
          </>
        ),
      },
      {
        label: "Subject-matter support",
        value: (
          <>
            <strong>University of Agriculture in Krakow</strong> - Research Module
          </>
        ),
      },
    ],
  },

  contact: {
    eyebrow: "Contact",
    title: "Let's talk about PION.ier at your institution",
    lead: "Tell us who you are and what you would like to achieve. We will reply with a suggested first step.",
    details: [
      ["E-mail", "info@pion-ier.eu"],
      ["Phone", "+48 512 971 958"],
    ],
  },

  form: {
    whoLegend: "Who do you represent? *",
    who: {
      szkola: "A school or educational institution",
      jst: "Local government or a public institution",
      biznes: "Business and sponsorship",
      inna: "Another organisation",
    },
    name: "Full name *",
    namePlaceholder: "Jane Smith",
    institution: "Institution *",
    institutionPlaceholder: "Name of your institution",
    email: "E-mail *",
    emailPlaceholder: "name@institution.org",
    message: "Message",
    messagePlaceholder: "Briefly describe what you would like to achieve…",
    honeypot: "Website",
    consent: "I consent to the processing of my data in order to reply to this message.",
    submit: "Send message",
    sending: "Sending…",
    doneTitle: "Message sent",
    server: {
      errWho: "Please choose who you represent.",
      errName: "Please enter your full name.",
      errInstitution: "Please enter the name of your institution.",
      errEmail: "Please enter a valid e-mail address.",
      errConsent: "We need your consent to be able to reply.",
      invalid: "Please check the highlighted fields and try again.",
      notConfigured: "The form is not set up yet. Please try again later.",
      failed: "The message could not be sent. Please try again in a moment.",
      sent: "Thank you! Your message has been sent.",
      success: "Thank you! We will reply with a suggested first step.",
    },
  },

  footer: {
    tagline: "A social and educational innovation based on vertical hydroponics. Materials licensed under CC BY 4.0.",
    project: "Project",
    about: "About the project",
    solution: "Solution",
    materials: "Education and materials",
    results: "Results",
    cooperation: "Partnership",
    forSchools: "For schools and institutions",
    forGovernment: "For local government",
    forBusiness: "For business",
    contact: "Contact",
    info: "Information",
    privacy: "Privacy policy",
    accessibility: "Accessibility statement",
    funding: [
      {
        label: "Project co-funded by the EU",
        value: "The innovation was developed in the Greenowacje green innovation incubator. #EUFunds",
        note: false,
      },
    ],
  },

  ebook: {
    eyebrow: "PION.ier materials",
    titlePrefix: "Request the e-book:",
    /** Readable module names, in the same order as materials.coverSlugs. */
    names: [
      "Guide",
      "Knowledge Module",
      "Operations Module",
      "Technical Module",
      "Local Government & Business Module",
      "Research Module",
      "Education Module",
    ],
    lead: "Leave your e-mail and we'll send you the chosen material as soon as it's available. The materials are released under a CC BY 4.0 licence at the start of Q2 2027.",
    emailLabel: "E-mail *",
    emailPlaceholder: "name@institution.org",
    consent: "I agree to receive the chosen material and to be contacted about it.",
    submit: "Send request",
    sending: "Sending…",
    doneTitle: "Thank you!",
    doneText: "We've saved your request. We'll send the material to the address you gave once it's ready.",
    back: "Back to materials",
    notFoundTitle: "We couldn't find this material",
    notFoundText: "Check the list of materials and choose again.",
    server: {
      errEmail: "Please enter a valid e-mail address.",
      errConsent: "We need your consent to send the material.",
      invalid: "Please check the highlighted fields and try again.",
      notConfigured: "Saving requests is not set up yet. Please try again later.",
      failed: "The request could not be sent. Please try again in a moment.",
      success: "Thank you! We'll send the material once it's available.",
    },
  },

  subpages: enSubpages,
};

export default en;
