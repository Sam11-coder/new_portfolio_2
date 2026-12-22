// All projects live in one list.
//
// featured: true    shows the project as a big card at the top of the home page
// team              who built it: 'Solo', 'Partner', 'Team' or 'Coursework'
// myPart            for team projects, what I did myself
// results           numbers shown on the card (the first one) and on the project page
// flow              short steps, drawn as a numbered flow on cards that have no picture
// privateRepo       short note shown when the code can't be public
// status            shown when a project is still in progress
// cover             picture for the home page card, when it should differ from the screenshots
// images            screenshots on the project page: [{ src: '/screenshots/file.jpg', alt: 'what it shows' }]
//                   put the files in public/screenshots/
// imagesTitle       heading over the images, if not "Screenshots" (e.g. for photos)
// decisionsTitle    heading over the decisions, if not "What I did"
//
// Architecture diagrams for the project pages live in diagrams.js.

export const projects = [
  // ---------------------------------------------------------------
  {
    slug: 'ziphq-performance-dashboard',
    title: 'ZipHQ Performance Dashboard',
    team: 'Team',
    decisionsTitle: 'Key decisions',
    featured: true,
    summary:
      'A dashboard for a real client that pulls live project data from Asana and uses AI to write short summaries for managers.',
    tags: ['React', 'Asana API', 'AI', 'Cypress'],
    privateRepo: 'Client project, so the code is private',
    cover: {
      src: '/screenshots/ziphq-cover.jpg',
      alt: 'The ZipHQ dashboard: open tickets, tickets past their SLA, and charts of hours by work area and by person.',
    },
    images: [
      {
        src: '/screenshots/ziphq-dashboard.jpg',
        alt: 'Main dashboard: filters on the left, tickets past their SLA in the middle, hours by work area and rework hours by person on the right.',
      },
      {
        src: '/screenshots/ziphq-ai-summary.jpg',
        alt: 'The AI summary for one overdue ticket, opened from its View Summary button.',
      },
      {
        src: '/screenshots/ziphq-effort-compliance.jpg',
        alt: 'Effort compliance view: how many tasks stayed within their time estimate, and the ones that went far over.',
      },
    ],
    whyBuilt:
      "ZipHQ's managers were checking on projects by hand. We wanted them to open one page, see how each team was doing, and get a short summary they could read in a minute.",
    flow: ['Projects in Asana', 'Backend pulls the data', 'AI writes a summary', 'Dashboard in React'],
    howItWorks: [
      'The backend pulls live tasks and projects from the Asana API.',
      'The dashboard turns that data into charts that show how each team is doing.',
      'An AI model reads the same data and writes a summary in plain English.',
      'Cypress tests cover the front end and unit tests cover the backend.',
    ],
    techStack: ['React', 'JavaScript', 'Asana API', 'AI summaries', 'Cypress', 'Unit tests'],
    decisions: [
      "Added AI summaries because most managers don't want to dig through charts. A few sentences is often enough.",
      'Wrote Cypress tests for the front end so we would catch broken pages before the client did.',
      'Wrote backend unit tests to make sure the Asana data came through correctly every time.',
    ],
  },

  // ---------------------------------------------------------------
  {
    slug: 'aws-automated-incident-response',
    title: 'AWS Automated Incident Response',
    team: 'Partner',
    featured: true,
    summary:
      'A small AWS setup that baits attackers with a honeypot, spots them with GuardDuty, and blocks their IP on its own.',
    tags: ['AWS', 'Cloud Security', 'Python'],
    github: 'https://github.com/Sam11-coder/AWS-Automated-Incident-Response',
    results: [{ value: 'Minutes to seconds', label: 'time to block an attacker, with no one at the keyboard' }],
    whyBuilt:
      "Normally someone has to see the alert, look up the IP and block it by hand. That takes time, and attackers don't wait. I wanted to see if I could take the person out of that loop.",
    flow: ['Attacker scans the honeypot', 'GuardDuty flags it', 'Lambda grabs the IP', 'Network ACL blocks it'],
    howItWorks: [
      'Honeypot: an EC2 server left open on purpose, so attackers find it first.',
      'AWS GuardDuty watches for scans and break-in attempts.',
      'When GuardDuty raises a finding, an EventBridge rule catches it and starts a Lambda function written in Python.',
      'The Lambda pulls the attacker\'s IP out of the finding and adds a DENY rule for it to the Network ACL, so the IP gets blocked.',
    ],
    techStack: ['AWS EC2', 'AWS GuardDuty', 'Amazon EventBridge', 'AWS Lambda', 'Python', 'Network ACLs'],
    decisions: [
      "Used a honeypot so attackers hit a server that doesn't matter instead of the real one.",
      'Made the whole thing automatic, from alert to block, so it works even when nobody is watching.',
      'Picked GuardDuty because it is built into AWS and already knows a lot of attack patterns.',
    ],
  },

  // ---------------------------------------------------------------
  {
    slug: 'ai-job-aggregator',
    title: 'AI Job Aggregator',
    team: 'Solo',
    featured: true,
    summary:
      'My own job search tool, built as small services. The backend takes in job posts, saves them and keeps live stats. Next, a local AI model will score each post for me.',
    tags: ['Microservices', 'Python', 'Docker', 'Kafka', 'Redis'],
    privateRepo: 'Repo is private while I build it',
    status: 'In progress: backend works, the scraper and AI are next',
    whyBuilt:
      'Job hunting means reading the same kind of posting over and over. I already have a gaming PC with a decent GPU, so I figured I could run an AI model on it and let it do the first read for me.',
    flow: ['Receiver checks each post', 'Kafka queues it', 'Storage saves it to MySQL', 'Worker keeps stats in Redis'],
    howItWorks: [
      'Receiver: the front door. It checks every event against an OpenAPI spec and puts it on a Kafka queue.',
      'Kafka: the queue between the services. Storage and Processing each read the events from it.',
      'Storage: the only service allowed to touch MySQL, so each service owns its own data.',
      'Processing: a worker that keeps running stats, like the average match score, and stores them in Redis.',
      'It all runs with Docker Compose, and I load test it with JMeter to see how it handles a big batch of posts at once.',
      'Coming next: a scraper, and the Qwen 2.5 model running in Ollama on my own GPU.',
    ],
    techStack: ['Python', 'Connexion', 'OpenAPI', 'Kafka', 'MySQL', 'Redis', 'Docker Compose', 'JMeter', 'Ollama'],
    decisions: [
      'Split it into small services so I can change or restart one without touching the rest.',
      'Only the storage service can talk to the database. That keeps the other services simple.',
      'Running the AI on my own hardware means no API bills, and my data stays on my machine.',
    ],
  },

  // ---------------------------------------------------------------
  {
    slug: 'adapt-ai',
    title: 'Adapt-AI for Google Classroom',
    team: 'Team',
    featured: true,
    summary:
      'A Chrome extension that helps teachers adapt assignments for students with dyslexia. I built the read-aloud feature.',
    tags: ['Chrome Extension', 'JavaScript', 'Accessibility', 'Gemini'],
    privateRepo: 'Sponsored project, so the code is private',
    myPart:
      "I built read-aloud for both the teacher and the student views. It reads the assignment out loud and highlights each word as it's spoken. Some voices don't report which word they're on, so I timed them myself and wrote a fallback that works out where the voice is.",
    whyBuilt:
      'Students with dyslexia often need their own version of an assignment, and making those by hand takes teachers a lot of time. This was our industry sponsored project (ISSP) at BCIT.',
    flow: ['Teacher opens an assignment', 'Gemini adapts it per student', 'Teacher reviews and edits', 'Student reads with read-aloud'],
    howItWorks: [
      'Adds an "Adapt Assignment" button right inside Google Classroom.',
      'Opens a review page with the original and the adapted version side by side.',
      'The teacher picks a student, reads why the AI changed things, then edits or accepts it.',
      'The backend runs on Google Apps Script and uses Gemini to adapt the text.',
      "Read-aloud uses the browser's built-in voices and highlights each word as it goes.",
    ],
    techStack: ['JavaScript', 'Chrome Extensions', 'Web Speech API', 'Google Apps Script', 'Gemini'],
    decisions: [
      "Used the browser's built-in speech, so read-aloud needs no extra service or cost.",
      "Measured how fast Google's voices actually talk at each speed, so the highlight stays in sync even when the voice gives no timing.",
      'Made separate teacher and student views. A teacher is checking the content, a student just wants to read.',
    ],
  },

  // ---------------------------------------------------------------
  {
    slug: 'video-streaming-microservices',
    title: 'Video Streaming Microservices',
    team: 'Team',
    summary:
      'A video upload and streaming site split into five Docker containers, with logins, a private network and automated tests.',
    tags: ['Docker', 'Microservices', 'Node.js', 'Flask'],
    privateRepo: 'Course project, repo is private',
    myPart: 'I wrote the Dockerfile and .dockerignore for the file storage service (fs-service).',
    results: [
      { value: '79%', label: 'smaller upload app image (1.65 GB down to 343 MB)' },
      { value: '6.6s to 1.2s', label: 'rebuild time after a code change' },
    ],
    whyBuilt:
      'This was our Docker project for ACIT 3495. We wanted it to look like a real app, not a hello world, and to do it properly: small images, nothing running as root, and no passwords in the code.',
    flow: ['Browser', 'Upload and stream apps', 'Auth service checks the login', 'File service talks to MySQL'],
    howItWorks: [
      'Two web apps face the user: one to upload videos and one to watch them.',
      'The login service, file service and database sit on a private network with no open ports.',
      "Every upload and stream checks the user's login token first.",
      'After that check, the apps call the file service (fs-service), the only service that talks to MySQL.',
      'Videos stream in chunks, so you can skip ahead without loading the whole file.',
      'Named volumes keep the videos and database safe even if a container gets deleted.',
    ],
    techStack: ['Docker', 'Docker Compose', 'Node.js', 'Express', 'Python', 'Flask', 'MySQL', 'Trivy'],
    decisions: [
      'Multi-stage builds on slim base images, which made the upload app image 79% smaller.',
      'No container runs as root, and the tests check that.',
      'Trivy scans every image on each push. It caught an old PyJWT version, so we updated it.',
      'Health checks make sure the database is really ready before the apps start.',
    ],
  },

  // ---------------------------------------------------------------
  {
    slug: 'erp-architecture',
    title: 'ERP System Across Multiple Servers',
    team: 'Partner',
    summary:
      'A business (ERP) system spread over several virtual servers, with an OPNsense firewall deciding which server can talk to which.',
    tags: ['Networking', 'Firewall', 'Virtualization'],
    github: 'https://github.com/nav-azizi/erp_project',
    whyBuilt:
      "Real companies don't run everything on one box. I wanted to see what it takes to set up a business system that keeps going if one server dies, and to lock down the traffic between servers.",
    flow: ['Client sends a request', 'Nginx picks the least busy server', 'ERPNext saves to MySQL', 'Replica keeps a copy'],
    howItWorks: [
      'Admin, HR and Sales clients reach the ERP through an Nginx load balancer.',
      'The load balancer sends each request to whichever of the two ERPNext servers is least busy.',
      'Both servers use one ERPNext backend, which saves everything to MySQL.',
      "The database is copied to a second MySQL server, so there's always a backup.",
      'OPNsense controls the traffic to the clients, the load balancer and MySQL.',
      'It is all set up with Docker Compose and runs in VirtualBox.',
    ],
    techStack: ['VirtualBox', 'OPNsense', 'Nginx', 'ERPNext', 'MySQL replication', 'Docker Compose'],
    decisions: [
      'Put OPNsense in the middle so all the traffic rules live in one place.',
      'Spread the ERP across VMs to get closer to how a mid-size company would run it.',
      'Started from "block everything" and only opened what each server needed.',
    ],
  },

  // ---------------------------------------------------------------
  {
    slug: 'self-hosted-server',
    title: 'Home Server',
    team: 'Solo',
    summary:
      'A server at home that runs this portfolio and my store app in Docker. It is online through Cloudflare Tunnels with no open ports.',
    tags: ['Self-hosting', 'Docker', 'Cloudflare'],
    imagesTitle: 'Photo',
    images: [
      {
        src: '/screenshots/home-server.jpg',
        alt: 'Inside the server case: Gigabyte motherboard, liquid CPU cooler, Radeon graphics card and white case fans.',
      },
    ],
    whyBuilt:
      'Reading about servers only gets you so far. I wanted something real that I have to keep running, update, and fix when it breaks.',
    flow: ['Visitor', 'Cloudflare', 'Tunnel to my server', 'Docker container'],
    howItWorks: [
      'Runs Ubuntu Server.',
      "Every app gets its own Docker container, so they can't mess with each other.",
      'Cloudflare handles DNS and sends traffic to the server through a tunnel.',
      'Nothing is port forwarded on my router.',
    ],
    techStack: ['Ubuntu Server', 'Docker', 'Docker Compose', 'Nginx', 'Cloudflare Tunnels'],
    decisions: [
      'Docker for every app, so I can rebuild or move one without breaking the rest.',
      'Cloudflare Tunnels instead of opening ports, which keeps my home network closed off.',
      'Keep my configs in Git and use Bash scripts to automate updates.',
    ],
  },

  // ---------------------------------------------------------------
  {
    slug: 'python-store-application',
    title: 'Python Store App',
    team: 'Solo',
    summary:
      "A Flask web app for running a small store: products, categories, customers and orders, with a stock check that rolls an order back if there isn't enough.",
    tags: ['Python', 'Flask', 'SQLAlchemy', 'SQLite', 'Docker'],
    github: 'https://github.com/Sam11-coder/pyhton_store',
    liveDemo: 'https://store.sameerahmadi.com/',
    whyBuilt:
      'I wanted to get really comfortable with object oriented programming, so I picked something with a lot of moving parts: products, stock and orders.',
    flow: ['Browser', 'Flask app checks the stock', 'SQLAlchemy', 'SQLite'],
    howItWorks: [
      'A Flask web app, with Jinja2 templates for the pages.',
      "It manages products, categories, customers and orders. Each customer's page shows their pending and completed orders.",
      "Before an order is completed, the app checks the stock. If there isn't enough, it rolls the whole order back, so nothing is half saved.",
      'SQLAlchemy models save everything to a SQLite database.',
      'It runs with Docker Compose, and a seed script fills it with test data on the first run.',
    ],
    techStack: ['Python', 'Flask', 'SQLAlchemy', 'SQLite', 'Jinja2', 'Docker Compose'],
    decisions: [
      'Gave each real thing in the store (product, category, customer, order) its own SQLAlchemy model.',
      'Kept the code small and readable on purpose, so it is easy to add features.',
    ],
  },

  // ---------------------------------------------------------------
  {
    slug: 'cit-labs',
    title: 'CIT Networking and Sysadmin Labs',
    team: 'Coursework',
    summary:
      'Hands-on labs from my BCIT program: setting up servers, routing between networks and scanning with nmap.',
    tags: ['Networking', 'Sysadmin'],
    howItWorks: [
      'Routing labs: setting up and securing routes between subnets.',
      'Server labs: managing Windows Server and Linux machines.',
      'Scanning: using nmap to see what is running on a network.',
      'Protocols: working with TCP/IP and figuring out why things are not connecting.',
    ],
    techStack: ['Windows Server', 'Linux', 'TCP/IP', 'nmap', 'VirtualBox'],
    decisions: [
      'I wrote notes for every lab, so I have my own reference for networking topics.',
      'Most of what I learned came from things breaking and having to figure out why.',
    ],
  },
]

export const featuredProjects = projects.filter((p) => p.featured)
export const otherProjects = projects.filter((p) => !p.featured)
