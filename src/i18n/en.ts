export const en = {
  'site.name': 'Foysal Ahmmed Limon',
  'site.shortName': 'Foysal',
  'site.skip': 'Skip to content',
  'site.location': 'Dhaka, Bangladesh',
  'site.newTab': '(opens in a new tab)',

  'nav.label': 'Sections',
  'nav.home': 'Home',
  'nav.about': 'About',
  'nav.experience': 'Experience',
  'nav.work': 'Work',
  'nav.skills': 'Skills',
  'nav.contact': 'Contact',
  'nav.resume': 'Résumé',
  'nav.openMenu': 'Menu',
  'nav.closeMenu': 'Close',

  'hero.firstName': 'Foysal',
  'hero.lastName': 'Ahmmed Limon',
  'hero.intro':
    "I'm a software engineer in Dhaka. I build and run a live GPS vehicle tracking platform, mostly in TypeScript: React dashboards, Node.js APIs and the servers and monitoring behind them.",
  'hero.seeWork': 'See my work',
  'hero.resume': 'Download résumé',
  'hero.caption': 'Kanchenjunga, {height} m, as seen from Tetulia, Panchagarh',

  'about.title': 'About',
  'about.intro': "Who I am and where I'm from.",
  'about.first':
    "I'm Foysal Ahmmed Limon, a software engineer at Easytrax World in Dhaka. Since July 2024 I've worked on its GPS vehicle tracking platform: the APIs and dashboards, the servers they run on and the alerts that tell us when something breaks.",
  'about.second':
    "I'm from Panchagarh, at the northern tip of Bangladesh. On clear days you can see Kanchenjunga from there, and that's the view at the top of this page.",
  'about.studied': 'Studied',
  'about.studiedValue':
    'B.Sc. in Software Engineering, Daffodil International University, 2021 (CGPA 3.76)',
  'about.basedIn': 'Based in',
  'about.buildsWith': 'Builds with',
  'about.buildsWithValue': 'TypeScript, React, Node.js, PostgreSQL and MongoDB',
  'about.portrait': 'Portrait of Foysal Ahmmed Limon',

  'experience.title': 'Experience',
  'experience.intro': "Where I work and what I've built there.",
  'experience.present': 'present',
  'experience.ongoing': 'In progress',
  'experience.easytrax.role': 'Software Engineer',
  'experience.easytrax.summary':
    'Easytrax World runs a GPS vehicle tracking platform: a device TCP parser and queue-based workers take in live telemetry from vehicles, and a REST API and dashboards serve it. I maintain and debug the whole platform, and I built or rebuilt these parts of it:',
  'experience.customerWeb.title': 'Customer web app',
  'experience.customerWeb.body':
    "The web app Easytrax customers use to watch their fleet: a live map, trip history replay, geofences, fuel graphs and reports exported to PDF and Excel. I've been its main developer since December 2024; I moved it from Create React App to Vite and every map to Google's Advanced Markers.",
  'experience.dashboard.title': 'Admin dashboard',
  'experience.dashboard.body':
    "Rewrote the internal admin dashboard in React 19 and TypeScript, with JWT refresh and role-based access. It's live in production.",
  'experience.android.title': 'Android app',
  'experience.android.body':
    'Added token refresh and a forced logout for revoked tokens to the customer Android app, fixed its most common crashes and removed the code left over from the old tracking server.',
  'experience.platform.title': 'Platform backend',
  'experience.platform.body':
    'Fixes and features across the Django API, the Celery workers and the Node.js TCP parser: buffering split TCP frames and reading fuel sensors on Concox trackers, Redis and broker timeouts, and showing devices that report without a GPS fix as online.',
  'experience.trackRepair.title': 'GPS track repair',
  'experience.trackRepair.body':
    'A tool that finds gaps and GPS spikes in vehicle tracks, fills the gaps with OSRM road routes and writes the corrected tracks back to production.',
  'experience.monitoring.title': 'Monitoring as code',
  'experience.monitoring.body':
    'Metrics, dashboards and alerts, all set up as code. Telegram alerts cover the servers, PostgreSQL, MongoDB, Elasticsearch and the Celery queues.',
  'experience.geocoding.title': 'Reverse geocoding',
  'experience.geocoding.body':
    'Rewriting the reverse-geocoding API in TypeScript for lower latency and fewer paid calls, with an LRU cache, provider fallback, quotas and a circuit breaker.',
  'experience.installer.title': 'Field-installer app',
  'experience.installer.body':
    "A web app for the installers in the field, with a REST API that the admin dashboard also uses. It's covered by 54 unit tests.",
  'experience.qa.title': 'Test automation',
  'experience.qa.body':
    'End-to-end tests for the platform: login, dashboard and password reset, written with page objects in Selenium and TestNG, then a start on moving them to Playwright.',
  'experience.operations.title': 'Servers and incidents',
  'experience.operations.body':
    'Linux and Docker server operations and production incident response. I test the APIs with Postman before each release.',

  'work.title': 'Work',
  'work.intro': 'Two projects of my own: a REST API and a full-stack web app.',
  'work.tourApi':
    'A modular REST API for booking tours. Bookings and payments run in MongoDB transactions. Users sign in with a password or Google, verify their email with a one-time code, pay through SSLCommerz and get PDF invoices by email.',
  'work.crownArt':
    'A full-stack art class platform: a React client on Firebase Hosting and an Express and MongoDB API, with Google sign-in and Stripe payments. JWT role checks give each kind of user their own dashboard.',
  'work.crownArt.student': 'Student',
  'work.crownArt.studentCan': 'Picks classes, pays with Stripe, enrolls',
  'work.crownArt.instructor': 'Instructor',
  'work.crownArt.instructorCan':
    'Adds and edits classes, which wait for review',
  'work.crownArt.admin': 'Admin',
  'work.crownArt.adminCan':
    'Approves or denies classes with feedback, assigns roles',
  'work.endpoints': 'Endpoints',
  'work.roles': 'Roles',
  'work.live': 'Open live site',
  'work.source': 'Read the code',

  'skills.title': 'Skills',
  'skills.intro': 'The languages, frameworks and tools I work with.',
  'skills.languages': 'Languages',
  'skills.backend': 'Backend',
  'skills.frontend': 'Frontend',
  'skills.databases': 'Databases',
  'skills.devops': 'DevOps and monitoring',
  'skills.testing': 'Testing',

  'contact.title': 'Contact',
  'contact.intro':
    'Have a project or a role in mind? Email me, send a WhatsApp message or call.',
  'contact.email': 'Email',
  'contact.whatsapp': 'WhatsApp',
  'contact.phone': 'Phone',
  'contact.location': 'Based in',

  'footer.copyright': '© {year} Foysal Ahmmed Limon',
  'footer.github': 'GitHub',
  'footer.linkedin': 'LinkedIn',
} as const;
