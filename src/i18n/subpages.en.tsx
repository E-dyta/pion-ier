import type { SubpagesContent } from "./blocks";
import { homeAnchor, routes, subpagePath } from "./config";

/** English subpage copy. Cross-links use the /en-prefixed URLs. */
const A = {
  contact: homeAnchor("en", "contact"),
  materials: homeAnchor("en", "materials"),
  companies: subpagePath("en", routes.companies),
  institutions: subpagePath("en", routes.institutions),
  offer: subpagePath("en", routes.offer),
};

/** Back-link targets (labelled by the homepage section the subpage opens from). */
const BACK = {
  audience: { label: "Who it's for", section: "audience" },
  process: { label: "How we work together", section: "process" },
  about: { label: "About the project", section: "about" },
  solution: { label: "The solution", section: "solution" },
};

const PHONE = "+48 512 971 958 (Mon–Fri, 10:00–16:00)";

const enSubpages: SubpagesContent = {
  /* ===================================================================== DOC 05 */
  schools: {
    meta: {
      title: "Hydroponics at school - lessons and experiments | PION.ier",
      description:
        "Students build the station, run the growing cycle and the experiments. The teacher gets ready-made lesson plans and instructions. See how to start.",
    },
    back: BACK.audience,
    hero: {
      eyebrow: "PION.ier at school",
      title: "PION.ier at school",
      lead: "Lessons where students build and run the growing station themselves, measure the parameters and test their own hypotheses. The teacher gets a ready-made programme - no hydroponics expertise needed.",
      actions: [
        { label: "Book a free consultation for your school", href: A.contact, variant: "primary" },
        { label: "Notify me about the materials", href: A.materials, variant: "link" },
      ],
      facts: [
        { value: "10", label: "ready-made lesson plans" },
        { value: "3", label: "experiment protocols" },
        { value: "≈1×1 m", label: "of space needed" },
        { value: "all year", label: "growing and lessons" },
      ],
    },
    blocks: [
      {
        type: "prose",
        heading: "Hands-on lessons without building everything from scratch",
        body: [
          "Many schools want to run science lessons where students actually do something rather than just listen. The obstacles are usually the same: no time to prepare, no equipment, no space, and the worry that the project won't survive the first break.",
          "In the conversations with teachers and students that the project grew out of, the same themes kept coming back:",
        ],
      },
      {
        type: "callout",
        tone: "cream",
        body: [
          "“Time, time… it limits us teachers every single time - procedures, space too.” - a teacher",
          "“It's great, because you remember it differently - when you touch, smell, see it.” - a student",
        ],
      },
      {
        type: "list",
        heading: "What students do",
        variant: "bullet",
        items: [
          "Assemble the station in four teams. Each team has its own instructions and its own question, for example: “How do you replace the function of soil in hydroponics?”.",
          "Transplant the plants from soil into net pots: clean the roots, assess the seedlings, label and document them.",
          "Measure pH, EC and nutrient temperature, plant height, leaf count, and finally the harvest mass.",
          "Run an experiment with a test tower and a control tower: change one condition and compare the results.",
          "Analyse the data - draw charts, test the hypothesis and consider what to do differently.",
          "Discover the jobs and degree paths where these skills are useful.",
        ],
        footnote: "Students work in teams of 4–6. Everyone has their own task: assembly, organising the station, documentation, measurements.",
      },
      {
        type: "list",
        heading: "What the teacher gets",
        variant: "check",
        items: [
          "10 lesson plans with objectives, flow and assessment guidance,",
          "3 experiment protocols with worksheets and data tables, prepared with a researcher from the University of Agriculture in Kraków,",
          "step-by-step assembly instructions, split by team and with safety rules,",
          "work organisation - roles, stage timings, material list, checklists,",
          "lesson knowledge - an e-book on hydroponics, native plants, biodiversity and green careers,",
          "support from the PION.ier team at launch and, where needed, training for the educator, help with selecting and buying equipment, adapting the project to the level and profile of the class and themed workshops - the scope of support is agreed individually.",
        ],
      },
      {
        type: "toggle",
        heading: "In secondary and vocational schools",
        intro: "The same materials work across school types - pick your profile.",
        items: [
          {
            label: "Secondary school",
            title: "Secondary school",
            text: "Most useful for biology-chemistry and maths-science classes. The experiments teach working with a hypothesis, variables and data, and the lessons on jobs and degree paths help with choosing what comes next.",
          },
          {
            label: "Technical & vocational school",
            title: "Technical and vocational school",
            text: "For profiles linked to nutrition, catering, food technology, agriculture and environmental protection. Herbs and leafy vegetables from your own crop can be used in the workshop. Students learn a technology the industry is starting to adopt.",
          },
        ],
      },
      {
        type: "timeline",
        heading: "What a semester with PION.ier can look like",
        intro: "This is a suggestion - plans can be picked and reordered.",
        items: [
          { marker: "Week 1–2", title: "Plans 1–3", text: "Where food comes from, biodiversity, how hydroponics works." },
          { marker: "Week 3", title: "Assembling the station and planting", text: "Ideally a double lesson block." },
          { marker: "Week 4", title: "Designing an experiment", text: "Plan 5 or a protocol from the Research Module." },
          { marker: "Week 5–8", title: "Observation", text: "5–10 minutes a week, plus selected plans (companion planting, smart farming)." },
          { marker: "Week 9", title: "Analysing the experiment results" },
          { marker: "Week 10", title: "Competencies and green careers", text: "Plans 6 and 9." },
        ],
      },
      {
        type: "list",
        heading: "How much work it takes",
        variant: "bullet",
        items: [
          "To start: reading the Guide and the Operational Module, choosing a spot, an intro lesson, assembly (1-2 lesson hours, depending on the group) and planting.",
          "Each week: a short service routine - measuring pH and EC, topping up water, taking notes. Students can take over some of the tasks.",
          "During the experiment: 5–10 minutes of observation a week and one wrap-up lesson.",
          "A timer switches the light and ventilation on, so the station needs no daily attention.",
        ],
      },
      {
        type: "prose",
        heading: "Safety",
        body: [
          "The instructions cover the rules for working with electrical devices and water: where to place the devices, how to route the cables, what not to do. Liquids used to prepare and adjust the nutrient solution should be measured and added slowly and gradually, under adult supervision and following the manufacturer's instructions. Before assembly the group goes over the safety rules, and at the end the teacher checks and signs off the station.",
        ],
      },
      {
        type: "faq",
        heading: "Questions from headteachers",
        items: [
          { q: "How much does it cost?", a: "The cost depends on the configuration and the scope of support. The first consultation is free - after it we prepare a quote." },
          { q: "Where do we find the funding?", a: "If the school is public and has a project idea, we can look for programmes and sponsors together and prepare an application. We don't guarantee securing the funds, but we bring experience in writing applications and planning projects." },
          { q: "How much space is needed?", a: "About 1 × 1 m of floor, about 2 m of height and a power socket. A classroom, a lab or a corridor is enough." },
          { q: "Who looks after the station?", a: "The teacher in charge, with the students. The roles are described in the Operational Module." },
          { q: "Does it work with younger students?", a: "We tested PION.ier in secondary schools. We're open to working with younger students - let's talk about how to adapt the materials." },
        ],
      },
      {
        type: "callout",
        tone: "lime",
        title: "From the pilot",
        body: [
          "Since June 2026, students from five secondary schools have been testing the PION.ier micro-laboratory. The experience gathered helps us refine the instructions and the station's configuration.",
        ],
      },
      {
        type: "cta",
        heading: "Let's talk about PION.ier in your school",
        text: `The first consultation is free. Phone: ${PHONE}.`,
        actions: [
          { label: "Book a free consultation for your school", href: A.contact, variant: "primary" },
          { label: "Other institutions", href: A.institutions, variant: "link" },
        ],
      },
    ],
  },

  /* ===================================================================== DOC 06 */
  governments: {
    meta: {
      title: "A nature education programme for municipalities | PION.ier",
      description:
        "One model for schools, cultural centres and social facilities. Roll-out stages, indicators, full service and help securing funding.",
    },
    back: BACK.audience,
    hero: {
      eyebrow: "PION.ier for local governments",
      title: "PION.ier for local governments",
      lead: "A repeatable model of hands-on nature education for schools, cultural centres and social facilities. We propose roll-out stages and indicators to monitor the results, and our team runs the project and helps secure funding.",
      actions: [{ label: "Book a free consultation for your municipality", href: A.contact, variant: "primary" }],
      facts: [
        { value: "3", label: "roll-out models in a municipality" },
        { value: "4", label: "stages - from pilot to programme" },
        { value: "all year", label: "runs in any building" },
        { value: "≈79 kWh", label: "estimated use per month" },
      ],
    },
    blocks: [
      {
        type: "prose",
        heading: "A programme that lasts, instead of one-off events",
        body: [
          "Environmental education projects in municipalities are often one-off: a school garden that runs for one season, equipment that goes unused after a year, an event whose effect can't be measured.",
          "PION.ier runs in every building all year round, has a documented lesson programme and can be rolled out in further facilities using the same model.",
        ],
      },
      {
        type: "cards",
        heading: "Three roll-out models in a municipality",
        columns: 3,
        items: [
          { title: "Schools", text: "Secondary, technical and vocational schools - especially profiles linked to nutrition, catering, agriculture and environmental protection. Students run experiments and work with data. This is the model we tested in practice." },
          { title: "Cultural and non-formal education institutions", text: "Cultural centres, libraries, community rooms, local activity hubs. The station can host open workshops, and the harvest can become an occasion for culinary meet-ups for residents. A possible use, not yet tested." },
          { title: "Social and care facilities", text: "Social welfare homes, occupational therapy workshops, senior day centres. Plant activities and intergenerational projects, e.g. students helping seniors run the crop. A possible use, not yet tested." },
        ],
      },
      {
        type: "timeline",
        heading: "Rolling out in stages",
        intro: "We suggest starting small and expanding the programme based on data.",
        items: [
          { marker: "Stage 1 · months 1–6", title: "Pilot", text: "2–3 stations in selected facilities, e.g. a secondary school and a cultural centre. Staff get to know the solution and the municipality gathers its first observations." },
          { marker: "Stage 2 · months 7–12", title: "Evaluation", text: "Completing the first cycle, a delivery report. The harvest can go to local events or inter-school workshops." },
          { marker: "Stage 3 · year 2", title: "Expansion", text: "More facilities. Leaders from the pilot support the new teams. An inter-school competition is possible, e.g. for the best results with the lowest water and energy use (in preparation)." },
          { marker: "Stage 4 · year 3 onwards", title: "Municipal programme", text: "Based on the data gathered, the municipality can include the programme in its local strategies and apply for external funding." },
        ],
      },
      {
        type: "list",
        heading: "What our team does",
        variant: "check",
        items: [
          "advises on the project and matches the configuration to the facilities,",
          "orders and delivers the equipment,",
          "supports assembly and launch at the facilities,",
          "runs workshops for staff and participants,",
          "prepares delivery reports,",
          "helps find and secure funding.",
        ],
        footnote: "The teaching materials (e-books and video) are free. We'll publish them at the start of Q2 2027.",
      },
      {
        type: "prose",
        heading: "Help securing funding",
        body: [
          "Our team has experience writing grant applications, planning projects and finding programmes and sponsors. If a municipality or one of its facilities has a strong project idea, we can prepare the application together. We settle up through an upfront fee and a success-based fee. We don't guarantee securing the funds.",
          "Possible funding directions include provincial environmental-protection fund programmes, EU programmes and participatory budgets. We check current calls individually.",
        ],
      },
      {
        type: "split",
        heading: "Measuring results",
        intro: "We propose indicators the municipality can agree with the facilities. These are evaluation goals, not results.",
        seekLabel: "Quantitative",
        offerLabel: "Qualitative",
        items: [
          {
            title: "Programme indicators",
            seek: "Number of facilities and participants, number and type of experiments carried out, water and energy use measured at the stations.",
            offer: "Whether students can gather and interpret growing data on their own, whether they understand the links between the growing method and resources, whether the materials cut teachers' preparation time.",
          },
        ],
      },
      {
        type: "callout",
        tone: "lime",
        title: "How much it costs",
        body: [
          "The cost depends on the number of facilities and towers, the scope of support, the workshops and current equipment prices. On the free consultation we'll set the scope and prepare a quote.",
          "Honestly about running costs: estimated electricity use is about 79 kWh per month for a setup of two towers and one 150 W lamp (estimated from hourly measurements and assumed operating schedules, not a full-month measurement). On top of that come nutrients, pH liquids and seeds for the following cycles.",
        ],
      },
      {
        type: "prose",
        heading: "Pilot status",
        body: [
          "PION.ier was created in the Greenowacje programme. Since June 2026, students from five secondary schools have been testing the PION.ier micro-laboratory. We'll publish the test results once they're analysed.",
        ],
      },
      {
        type: "cta",
        heading: "Let's talk about a programme for your municipality",
        text: `The first consultation is free. Phone: ${PHONE}.`,
        actions: [{ label: "Book a free consultation for your municipality", href: A.contact, variant: "primary" }],
      },
    ],
  },

  /* ===================================================================== DOC 07 */
  companies: {
    meta: {
      title: "CSR partnership: nature education in schools | PION.ier",
      description:
        "A programme in schools in your region or a hydroponic farm at your company - designed, delivered and documented in a report. Let's talk.",
    },
    back: BACK.audience,
    hero: {
      eyebrow: "Partnership for companies",
      title: "A partnership with PION.ier for companies",
      lead: "Two ways to get involved: a programme of hands-on nature education in schools in your region, or a hydroponic farm at your company. We design, deliver, run workshops and prepare a delivery report.",
      actions: [{ label: "Let's talk about a partnership", href: A.contact, variant: "primary" }],
      facts: [
        { value: "2", label: "directions for cooperation" },
        { value: "≈79 kWh", label: "estimated use per month" },
        { value: "report", label: "delivery report for comms" },
      ],
    },
    blocks: [
      {
        type: "toggle",
        heading: "Two directions for cooperation",
        intro: "Pick the model that fits the company's goals.",
        items: [
          {
            label: "A programme in schools",
            title: "A programme in schools in your region",
            text: "The company funds PION.ier stations in selected schools, and we roll them out together with the facilities. Students run crops and experiments all year. Employees can join the assembly or lead a lesson about their own job.",
          },
          {
            label: "A hydroponic farm at your company",
            title: "A hydroponic farm at your company",
            text: "We design and set up a larger hydroponic crop at the company's premises or plant, for example as part of environmental activities, a workshop space for employees or a source of herbs for the company kitchen. We recommend designing the farm together with a photovoltaic installation and an energy balance.",
          },
        ],
      },
      {
        type: "list",
        heading: "What our team does",
        variant: "check",
        items: [
          "consultation and a project matched to the company's goals,",
          "selecting, ordering and delivering the equipment,",
          "assembly and launch,",
          "workshops: hydroponics, native plants, biodiversity, zero waste, herbal plants,",
          "a delivery report, e.g. for communications or a social report.",
        ],
      },
      {
        type: "callout",
        tone: "lime",
        title: "No greenwashing",
        body: [
          "PION.ier is an educational, experimental micro-laboratory, not a commercial farm. We don't claim that hydroponic growing is free from environmental costs, or that it is automatically more ecological than growing in soil.",
          "We show how modern cultivation technologies work, what resources they require, what limitations they have and how they can be optimised. Hydroponic systems can run on a closed loop, which can reduce water losses compared with systems without recirculation - but the outcome depends on the design, the plant species and how the crop is managed, so it doesn't apply to every situation.",
          "The main value of PION.ier is that students explore these questions themselves - taking measurements, running experiments and making observations, combining knowledge from biology, chemistry, physics and data analysis.",
        ],
      },
      {
        type: "callout",
        tone: "cream",
        title: "Estimated energy consumption: from approximately 79 kWh per month",
        body: [
          "Estimated value for a setup consisting of two towers powered by one 150 W lamp, including ventilation and pumps. Based on hourly measurements and assumed operating schedules; not a full-month measurement.",
        ],
      },
      {
        type: "faq",
        heading: "Learn more about energy consumption",
        items: [
          {
            q: "Three lamp configurations and estimated consumption",
            a: "All values are for a complete setup: two towers, one LED lamp, ventilation and pumps. With a 150 W lamp that is about 79 kWh per month (about 44 kg CO2), with 200 W about 97 kWh (about 54 kg CO2), and with 300 W about 133 kWh (about 74 kg CO2). These are estimates, not full-month measurements.",
          },
          {
            q: "How we calculate these values",
            a: "We assume: the lamp runs 12 hours a day, ventilation 12 hours a day, pumps 24 hours a day, over a 30-day month. Hourly readings: a 300 W LED lamp is 0.30 kWh/h, ventilation 0.03 kWh/h, pumps 0.02 kWh/h. CO2 emissions are estimated using the KOBiZE factor of 553 kg CO2/MWh (2024).",
          },
          {
            q: "Why a smaller lamp doesn't mean half the consumption",
            a: "A 150 W lamp uses half as much energy as a 300 W lamp at the lamp level, but the system's total consumption drops by about 40%, because the ventilation and pumps run the same regardless of the lamp's power.",
          },
          {
            q: "What can be optimised",
            a: "Choosing lighting is about more than watts - PPE (µmol/J), PPF, PPFD and DLI matter too, and the light is matched to the species, growth stage and the natural light available. Consumption can be reduced by choosing energy-efficient LEDs with a high PPE, adjusting light intensity and duration to the plants, using dimming and daylight where possible, and measuring the real consumption of each component. For larger installations, photovoltaics are worth considering already at the design stage. We don't promise a specific level of savings without measurements.",
          },
        ],
      },
      {
        type: "steps",
        heading: "How we start",
        items: [
          { title: "Free consultation", text: "We get to know the company's goals and region." },
          { title: "Project proposal", text: "Number of schools or scale of the farm, schedule, scope of workshops and reporting." },
          { title: "Quote", text: "Prepared individually." },
          { title: "Delivery and report", text: "We roll out the project and document the results." },
        ],
      },
      {
        type: "cta",
        heading: "Let's talk",
        text: `Phone: ${PHONE}.`,
        actions: [
          { label: "Let's talk about a partnership", href: A.contact, variant: "primary" },
          { label: "Offer and roll-out", href: A.offer, variant: "link" },
        ],
      },
    ],
  },

  /* ===================================================================== DOC 08 */
  institutions: {
    meta: {
      title: "PION.ier in other facilities - let's talk",
      description:
        "We tested PION.ier in secondary schools. Working with younger children, seniors or another kind of facility? We'll adapt the project.",
    },
    back: BACK.audience,
    hero: {
      eyebrow: "Other facilities",
      title: "PION.ier in other facilities",
      lead: "We tested PION.ier in secondary schools, but the station works in any building and all year round. We're open to working with other groups. We don't have ready results from such places yet, but we'll gladly prepare a project matched to your participants.",
      actions: [{ label: "Let's talk about a project at your facility", href: A.contact, variant: "primary" }],
      facts: [
        { value: "5", label: "facility types it can work in" },
        { value: "all year", label: "whatever the season" },
        { value: "bespoke", label: "project matched to the group" },
      ],
    },
    blocks: [
      {
        type: "cards",
        heading: "Where it can work",
        columns: 3,
        items: [
          { title: "Primary schools", text: "Simpler observations and measurements, running the crop together, first research questions. We'll adapt the materials to the students' age." },
          { title: "Cultural centres, libraries, community rooms", text: "Open workshops for children, teenagers and adults. The harvest can be an occasion for culinary meet-ups." },
          { title: "Facilities for seniors", text: "Calm, regular plant activities. Intergenerational projects where students and seniors run the crop together." },
          { title: "Facilities for people with disabilities", text: "Occupational therapy workshops, special schools and centres. Working with plants at a pace matched to the group. We assess the station's accessibility with the facility before the start." },
          { title: "Rehabilitation facilities", text: "Activities built on systematic care of the crop and teamwork. We prepare the project individually, taking the facility's safety rules into account." },
          {
            title: "Have another implementation idea?",
            text: "Get in touch with us and let's discuss how PION.ier could be adapted to your institution or idea.",
            action: { label: "Get in touch", href: A.contact, variant: "link" },
          },
        ],
      },
      {
        type: "steps",
        heading: "How we start",
        items: [
          { title: "A conversation", text: "A free consultation: who the participants are, how much space and time you have, what you expect." },
          { title: "Project proposal", text: "Station configuration, activity plan, optional workshops." },
          { title: "Quote", text: "Prepared individually." },
          { title: "Launch", text: "Delivery, assembly and the first activities with our support." },
        ],
      },
      {
        type: "list",
        heading: "Workshops we can run",
        variant: "tag",
        items: [
          "Hydroponics - how it works",
          "How to start and keep a crop going",
          "Native plants",
          "Biodiversity",
          "Zero waste",
          "Herbal plants (phytotherapy)",
        ],
        footnote: "Herbal plants: plant knowledge, without medical advice.",
      },
      {
        type: "cta",
        heading: "Let's talk",
        text: `The first consultation is free. Phone: ${PHONE}.`,
        actions: [{ label: "Let's talk about a project at your facility", href: A.contact, variant: "primary" }],
      },
    ],
  },

  /* ===================================================================== DOC 11 */
  offer: {
    meta: {
      title: "PION.ier offer - roll-out, workshops and funding",
      description:
        "We run the whole project: from selecting and delivering the equipment to workshops and reports. We help find funding. The first consultation is free.",
    },
    back: BACK.process,
    hero: {
      eyebrow: "Offer and roll-out",
      title: "Offer and roll-out",
      lead: "We'll run the whole project - from choosing the equipment to the activities with participants. The materials are free, and we quote the services after a consultation, because the cost depends on the configuration and scope. The first conversation is free.",
      actions: [{ label: "Book a free consultation", href: A.contact, variant: "primary" }],
      facts: [
        { value: "free", label: "the first consultation" },
        { value: "CC BY 4.0", label: "free Edu-Kit materials" },
        { value: "turnkey", label: "the whole project, one team" },
      ],
    },
    blocks: [
      {
        type: "timeline",
        heading: "What cooperation looks like",
        items: [
          { marker: "Step 1", title: "Free consultation", text: "We talk about the facility, the participants, the place and the goals." },
          { marker: "Step 2", title: "Project proposal and quote", text: "Station configuration, activity plan, scope of support." },
          { marker: "Step 3", title: "Selecting, ordering and delivering the equipment", text: "We put together and deliver everything that's needed." },
          { marker: "Step 4", title: "Assembly and launch", text: "Participants assemble the station following the instructions, with our help." },
          { marker: "Step 5", title: "Workshops and support", text: "To the extent we agree on." },
          { marker: "Step 6", title: "Delivery report", text: "If it's needed, e.g. for the governing body, a partner or a grant-giver." },
        ],
      },
      {
        type: "list",
        heading: "What's free",
        variant: "check",
        items: [
          "The first consultation.",
          "The Edu-Kit materials - guide and modules in PDF plus videos, released under a CC BY 4.0 licence at the start of Q2 2027.",
        ],
      },
      {
        type: "cards",
        heading: "Services",
        intro: "We quote each service individually.",
        columns: 3,
        items: [
          { title: "Consulting and design", text: "Matching the configuration to the place and group. Designing new projects for a facility's needs - including outside schools." },
          { title: "Equipment", text: "Selecting products, ordering and delivery. Expanding towers for facilities that need a larger crop." },
          { title: "Themed workshops", text: "Hydroponics, how to start and keep a crop going, native plants, biodiversity, zero waste, herbal plants (phytotherapy) - plant knowledge, without medical advice." },
          { title: "Programmes for special groups", text: "Projects for rehabilitation facilities, seniors and young people with disabilities - prepared individually together with the facility." },
          { title: "Hydroponic farms for companies", text: "Designing and setting up a larger crop at a company, with a recommendation to combine it with photovoltaics.", action: { label: "Partnership for companies", href: A.companies, variant: "link" } },
          { title: "Reports", text: "A project delivery report: course, participants, measurement data, including water and electricity use." },
        ],
      },
      {
        type: "prose",
        heading: "Help securing funding",
        body: [
          "Our team has experience writing grant applications, planning and scoping projects and finding programmes and sponsors. If a facility - especially a public one - has a strong project idea but lacks the funds, we can prepare the application together with it.",
          "How we settle up: an upfront fee and a success-based fee, i.e. based on our share in the project and the amount of funding secured. We agree the details individually.",
          "What we don't promise: we don't guarantee securing the funds. We guarantee diligent work on the application.",
        ],
      },
      {
        type: "callout",
        tone: "lime",
        title: "How much does it cost?",
        body: [
          "The first consultation is free. The project cost depends on the number of towers, the scope of consulting, workshops and bespoke materials, and on current equipment prices. After the conversation we'll prepare a quote.",
          "Running costs - honestly: estimated electricity use about 79 kWh per month for a setup of two towers and one 150 W lamp (estimated from hourly measurements and assumed schedules, not a full-month measurement); nutrients, pH correction liquids, seeds or seedlings for the following cycles; water topped up once a week.",
        ],
      },
      {
        type: "list",
        heading: "What the facility needs",
        variant: "check",
        items: [
          "about 1 × 1 m of floor and about 2 m of height,",
          "a power socket nearby,",
          "a room temperature of 18–28°C,",
          "a person in charge (teacher, facilitator, therapist) and a group of participants.",
        ],
      },
      {
        type: "faq",
        heading: "Frequently asked questions",
        items: [
          { q: "Do you need to know hydroponics?", a: "No. The instructions and lesson plans guide you step by step, and we help at the start." },
          { q: "How long does the launch take?", a: "Assembly usually takes 30–60 minutes, planting about 20–30 minutes. It's easiest to do in a double lesson block or on consecutive days." },
          { q: "How often do you have to tend the crop?", a: "Once a week: measuring pH and EC, topping up water. A timer switches the light and ventilation on." },
          { q: "Is the station safe?", a: "The instructions cover the rules for working with electricity and water: electrical devices out of reach of water, cables routed along the frame, and liquids for preparing and adjusting the nutrient solution are measured and added slowly under adult supervision." },
          { q: "Can the station be expanded?", a: "Yes. The towers are modular - you can add levels and plant slots. We match the configuration during the consultation." },
          { q: "How much electricity does the station use?", a: "Roughly 79 kWh per month for a setup of two towers and one 150 W lamp (with ventilation and pumps). This is an estimate based on hourly measurements and assumed operating schedules, not a full-month measurement." },
          { q: "Do you work outside schools?", a: "Yes, we're open to other facilities." },
        ],
      },
      {
        type: "cta",
        heading: "Book a free consultation",
        text: `Fill in the contact form or call: ${PHONE}.`,
        actions: [
          { label: "Go to the form", href: A.contact, variant: "primary" },
          { label: "Other institutions", href: A.institutions, variant: "link" },
        ],
      },
    ],
  },

  /* ===================================================================== DOC 13 */
  cooperation: {
    meta: {
      title: "Cooperation - universities, organisations, partners | PION.ier",
      description:
        "We develop PION.ier with schools, academia, local governments, organisations and business. See where we can work together.",
    },
    back: BACK.process,
    hero: {
      eyebrow: "Cooperation",
      title: "Cooperation",
      lead: "We develop PION.ier as an open project. The materials are under a free licence, and we want to create the next experiments, lesson plans and roll-outs together with people who know their field better than we do.",
      actions: [{ label: "Propose a collaboration", href: A.contact, variant: "primary" }],
      facts: [
        { value: "CC BY 4.0", label: "materials under a free licence" },
        { value: "open", label: "project built together" },
        { value: "4", label: "partner types + companies" },
      ],
    },
    blocks: [
      {
        type: "split",
        heading: "Types of partners",
        intro: "With each type of partner we're looking for something different and can offer something different.",
        seekLabel: "What we're looking for",
        offerLabel: "What we can offer",
        items: [
          {
            title: "Universities and researchers",
            seek: "Proposals for new experiments, protocol reviews, cooperation on popularising science among students.",
            offer: "Contact with students at the moment they're choosing a degree, and stations where experiments run under the same conditions. The Research Module was created with Dr Eng. Małgorzata Czernicka, prof. of the University of Agriculture in Kraków.",
          },
          {
            title: "Non-governmental organisations",
            seek: "Organisations that want to run PION.ier activities in their facilities or fold it into their own projects.",
            offer: "Open materials (CC BY 4.0), roll-out support and workshops.",
          },
          {
            title: "Technology partners",
            seek: "Suppliers of hydroponics, lighting and measurement equipment, companies working on sensors and data logging, photovoltaic installers.",
            offer: "Testing in school conditions and feedback from teachers and students.",
          },
          {
            title: "Funding institutions and sponsors",
            seek: "Support for facilities that want to roll out PION.ier but lack the funds.",
            offer: "A documented programme, delivery reports and measurement data.",
          },
        ],
      },
      {
        type: "cards",
        heading: "And companies",
        columns: 2,
        items: [
          {
            title: "Companies",
            text: "A programme in schools in your region or a hydroponic farm at your company.",
            action: { label: "Partnership for companies", href: A.companies, variant: "link" },
          },
        ],
      },
      {
        type: "cta",
        heading: "Got an idea for working together?",
        text: "Tell us who you represent and what you're proposing. We'll reply and set up a call.",
        actions: [{ label: "Propose a collaboration", href: A.contact, variant: "primary" }],
      },
    ],
  },

  /* ===================================================================== DOC 14 */
  about: {
    meta: {
      title: "About PION.ier - the team and the story",
      description: "Who makes PION.ier, how it grew out of the Greenowacje programme and who supports the micro-laboratory.",
    },
    back: BACK.about,
    hero: {
      eyebrow: "About the project",
      title: "About the project",
      lead: "PION.ier blends “pion” - vertical growing - with “pioneer”. The students in the project are PION.iers: they observe, measure, compare and look for answers.",
      actions: [{ label: "Contact the team", href: A.contact, variant: "primary" }],
      facts: [
        { value: "3", label: "people behind the project" },
        { value: "Greenowacje", label: "the programme it grew in" },
        { value: "2026", label: "first tests with students" },
        { value: "CC BY 4.0", label: "materials licence" },
      ],
    },
    blocks: [
      {
        type: "timeline",
        heading: "How PION.ier came about",
        items: [
          { marker: "The start", title: "Conversations with teachers and students", text: "Teachers spoke about the lack of time, space and ready-made tools. Students - that they learn best when they can do something and see the effect." },
          { marker: "First version", title: "A self-sufficient vertical garden", text: "Prepared in the Greenowacje programme. Over time we decided that what matters most isn't the growing itself, but what students can learn by studying the plants. That's how the micro-laboratory, with its programme of activities and experiments, came about." },
          { marker: "2026", title: "Tests and materials", text: "We tested the station with students, improved the configuration and developed the materials." },
        ],
      },
      {
        type: "cards",
        heading: "The team",
        columns: 3,
        items: [
          { title: "Edyta Mebratu", text: "Sociologist. Worked as a recruiter and researcher at international tech companies. Knows the market of gardening solutions and suppliers in Poland and Europe. In the project she is responsible for solution design, research and digital materials." },
          { title: "Aleksandra Traczuk", text: "Lawyer. Board member of the Pracownia Zmiany Foundation - coordinates projects, writes and settles grant applications. Works with public administration. In the project she is responsible for legal analysis, coordination and contact with institutions." },
          { title: "Katarzyna Cichecka", text: "MSc Eng. in food technology and human nutrition (SGGW). Has taught vocational subjects in a technical school since 2003: nutrition, catering, hospitality and food technology. Runs a gardening and construction business. Is learning herbalism. In the project she brings teaching practice and food knowledge." },
        ],
      },
      {
        type: "list",
        heading: "Collaboration",
        variant: "bullet",
        items: [
          "**Subject-matter collaboration:** Dr Eng. Małgorzata Czernicka, prof. of the University of Agriculture in Kraków - author of the Research Module.",
          "**Graphic design of the materials:** Adrianna Nowosad.",
        ],
      },
      {
        type: "prose",
        heading: "The Greenowacje programme",
        body: [
          "PION.ier was created in GREENOWACJE! A generator of ideas for “green” innovation, which supports creating and testing social innovations in the area of the green transition.",
        ],
      },
      {
        type: "callout",
        tone: "cream",
        title: "Materials licence",
        body: [
          "PION.ier materials are released under a CC BY 4.0 licence. You may copy, print and adapt them, crediting the authors and the Greenowacje programme.",
        ],
      },
      {
        type: "cta",
        heading: "Let's talk about PION.ier",
        text: "Write to the team - we'll reply with a proposed first step.",
        actions: [{ label: "Contact the team", href: A.contact, variant: "primary" }],
      },
    ],
  },

  /* ============================================= SOLUTION subpage (moved table) */
  solution: {
    meta: {
      title: "The PION.ier solution - a hydroponic micro-laboratory",
      description:
        "A modular, mobile education-and-research station for year-round hydroponic growing and experiments in controlled conditions.",
    },
    back: BACK.solution,
    hero: {
      eyebrow: "Solution",
      title: "A micro-laboratory that fits in a single room",
      lead: "A modular, mobile education-and-research station for year-round hydroponic growing and experiments in controlled conditions. The set includes two hydroponic towers.",
      actions: [{ label: "Book a free consultation", href: A.contact, variant: "primary" }],
      facts: [
        { value: "2", label: "hydroponic towers in the set" },
        { value: "25", label: "plant slots per tower" },
        { value: "1 room", label: "fits in a single space" },
        { value: "all year", label: "growing, whatever the season" },
      ],
    },
    blocks: [
      {
        type: "cards",
        heading: "What the station is made of",
        columns: 3,
        items: [
          { title: "Hydroponic tower", text: "25 plant slots, soil-free growing thanks to a circulating nutrient solution." },
          { title: "Full-spectrum LED lighting", text: "Light for photosynthesis regardless of outside conditions." },
          { title: "Grow tent", text: "A controlled space: light, temperature, humidity." },
          { title: "Ventilation", text: "Air exchange and stable conditions." },
          { title: "Aeration", text: "More oxygen for the root system." },
          { title: "Safety elements", text: "Extension leads, mounts, cable routing." },
        ],
      },
      {
        type: "steps",
        heading: "How it works",
        items: [
          { title: "Water circuit", text: "A pump sends the nutrient solution to the top of the tower, and it flows back down into the tank." },
          { title: "Soil-free growing", text: "The plants grow without soil, and the roots have constant access to water and minerals." },
          { title: "Mobility", text: "The station is mobile - it can stand in a classroom or a corridor." },
        ],
      },
      {
        type: "cta",
        heading: "See how to roll out PION.ier",
        text: "We're preparing the full documentation and materials. To start, a conversation is enough.",
        actions: [
          { label: "Book a free consultation", href: A.contact, variant: "primary" },
          { label: "Offer and roll-out", href: A.offer, variant: "link" },
        ],
      },
    ],
  },
};

export default enSubpages;
