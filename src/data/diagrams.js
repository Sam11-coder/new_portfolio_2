// Architecture diagrams on the project pages, drawn by components/ArchitectureDiagram.jsx.
// Every box and arrow comes from that project's flow, howItWorks, techStack or myPart in projects.js.
//
// nodes    the boxes. name, up to 2 short sub lines, and key: true for the one box drawn in blue.
//          Keep names under ~16 characters and sub lines under ~18, or they won't fit the box.
// arrows   from -> to. both: true puts a head on each end. The arrow's shape is worked out from
//          where the boxes sit; route: { wide: 'hv' } forces "across, then up or down"
//          ('vh' is "up or down, then across").
// groups   a dashed box around boxes that really belong together (a network, a Docker host...).
//          label can differ per layout: { wide: '...', narrow: '...' }
//          labelAlign: 'left' (default), 'center' or 'right', to keep the label clear of arrows
// wide     [column, row] of each box on desktop, read left to right. Halves are fine (0.5).
// narrow   [column, row] on phones, read top to bottom. Two columns at most.
// caption  one line under the diagram saying what the blue box is

export const diagrams = {
  'aws-automated-incident-response': {
    title: 'AWS Automated Incident Response',
    desc: "An attacker scans the EC2 honeypot and GuardDuty raises a finding. An EventBridge rule catches it and starts a Python Lambda function, which adds a DENY rule for the attacker's IP to the Network ACL.",
    caption: 'Blue marks the step that blocks the attacker.',
    nodes: [
      { id: 'attacker', name: 'Attacker', sub: ['Scans the server'] },
      { id: 'honeypot', name: 'EC2 honeypot', sub: ['Left open', 'on purpose'] },
      { id: 'guardduty', name: 'GuardDuty', sub: ['Raises a finding'] },
      { id: 'eventbridge', name: 'EventBridge', sub: ['A rule catches', 'the finding'] },
      { id: 'lambda', name: 'Lambda (Python)', sub: ['Pulls the IP from', 'the finding'] },
      { id: 'nacl', name: 'Network ACL', sub: ['DENY rule', 'blocks the IP'], key: true },
    ],
    arrows: [
      { from: 'attacker', to: 'honeypot' },
      { from: 'honeypot', to: 'guardduty' },
      { from: 'guardduty', to: 'eventbridge' },
      { from: 'eventbridge', to: 'lambda' },
      { from: 'lambda', to: 'nacl' },
    ],
    // Desktop: along the top, then down and back under GuardDuty. Phones: one column.
    wide: { attacker: [0, 0], honeypot: [1, 0], guardduty: [2, 0], eventbridge: [3, 0], lambda: [3, 1], nacl: [2, 1] },
    narrow: { attacker: [0, 0], honeypot: [0, 1], guardduty: [0, 2], eventbridge: [0, 3], lambda: [0, 4], nacl: [0, 5] },
  },

  'ai-job-aggregator': {
    title: 'AI Job Aggregator, the parts that work today',
    desc: 'Job posts come in as events to the Receiver, which checks them against the OpenAPI spec and puts them on a Kafka queue. Storage reads them from Kafka and is the only service that writes to MySQL; Processing reads them too and keeps running stats in Redis. It all runs with Docker Compose.',
    caption: 'Blue marks Storage, the only service allowed to touch the database.',
    nodes: [
      { id: 'posts', name: 'Job posts', sub: ['Come in as events'] },
      { id: 'receiver', name: 'Receiver', sub: ['Checks each event', 'against OpenAPI'] },
      { id: 'kafka', name: 'Kafka', sub: ['Queue that holds', 'the events'] },
      { id: 'storage', name: 'Storage', sub: ['Only service that', 'touches MySQL'], key: true },
      { id: 'mysql', name: 'MySQL', sub: ['Saves the job posts'] },
      { id: 'processing', name: 'Processing', sub: ['Worker that keeps', 'running stats'] },
      { id: 'redis', name: 'Redis', sub: ['Stores the stats'] },
    ],
    arrows: [
      { from: 'posts', to: 'receiver' },
      { from: 'receiver', to: 'kafka' },
      { from: 'kafka', to: 'storage' },
      { from: 'kafka', to: 'processing' },
      { from: 'storage', to: 'mysql' },
      { from: 'processing', to: 'redis' },
    ],
    groups: [{ label: 'Docker Compose', nodes: ['receiver', 'kafka', 'storage', 'mysql', 'processing', 'redis'] }],
    // Kafka sits below the Receiver and fans out to the two services that read from it
    wide: { posts: [0, 0], receiver: [1, 0], kafka: [1, 1], storage: [2, 1], mysql: [3, 1], processing: [2, 2], redis: [3, 2] },
    narrow: { posts: [0.5, 0], receiver: [0.5, 1], kafka: [0.5, 2], storage: [0, 3], processing: [1, 3], mysql: [0, 4], redis: [1, 4] },
  },

  'adapt-ai': {
    title: 'Adapt-AI for Google Classroom',
    desc: 'The Chrome extension sends an assignment to the Apps Script backend, which has Gemini adapt it for each student; the teacher reviews it, the student reads it, and read-aloud speaks it in both views.',
    caption: 'Blue marks read-aloud, the part I built.',
    nodes: [
      { id: 'extension', name: 'Chrome extension', sub: ['Adds a button to', 'Google Classroom'] },
      { id: 'backend', name: 'Apps Script', sub: ['Runs the backend'] },
      { id: 'gemini', name: 'Gemini', sub: ['Adapts the text', 'for each student'] },
      { id: 'review', name: 'Review page', sub: ['Teacher edits or', 'accepts it'] },
      { id: 'student', name: 'Student view', sub: ['Reads the adapted', 'assignment'] },
      { id: 'readaloud', name: 'Read-aloud', sub: ['Browser voices,', 'highlights words'], key: true },
    ],
    arrows: [
      { from: 'extension', to: 'backend' },
      { from: 'backend', to: 'gemini', both: true },
      { from: 'backend', to: 'review' },
      { from: 'review', to: 'student' },
      { from: 'readaloud', to: 'review', route: { narrow: 'vh' } },
      { from: 'readaloud', to: 'student', route: { wide: 'hv' } },
    ],
    wide: { extension: [0, 0], backend: [1, 0], review: [2, 0], student: [3, 0], gemini: [1, 1], readaloud: [2, 1] },
    narrow: { extension: [0, 0], backend: [0, 1], gemini: [1, 1], review: [0, 2], student: [0, 3], readaloud: [1, 3] },
  },

  'video-streaming-microservices': {
    title: 'Video Streaming Microservices',
    desc: 'The browser uses the upload and stream apps. Each one checks the login token with the auth service, then calls fs-service, the only service that talks to MySQL. Auth, fs-service and MySQL sit on a private network with no open ports.',
    caption: 'Blue marks fs-service, the container I wrote the Dockerfile for.',
    nodes: [
      { id: 'browser', name: 'Browser', sub: ['Upload or watch'] },
      { id: 'upload', name: 'Upload app', sub: ['Takes new videos'] },
      { id: 'stream', name: 'Stream app', sub: ['Plays videos in', 'chunks'] },
      { id: 'auth', name: 'Auth service', sub: ['Checks the login', 'token first'] },
      { id: 'files', name: 'fs-service', sub: ['Stores the videos', 'My part: Dockerfile'], key: true },
      { id: 'mysql', name: 'MySQL', sub: ['On a named volume'] },
    ],
    // Both apps call both services, so their arrows share one line in the gap between them.
    // On phones the crossing arrows go down, across and down (vhv) through the gap above the network.
    arrows: [
      { from: 'browser', to: 'upload' },
      { from: 'browser', to: 'stream' },
      { from: 'upload', to: 'auth' },
      { from: 'upload', to: 'files', route: { narrow: 'vhv' } },
      { from: 'stream', to: 'auth', route: { narrow: 'vhv' } },
      { from: 'stream', to: 'files' },
      { from: 'files', to: 'mysql' },
    ],
    // On phones the arrows come in from the top at both sides, so the label sits between them
    groups: [
      {
        label: { wide: 'Private network, no open ports', narrow: 'Private network' },
        nodes: ['auth', 'files', 'mysql'],
        labelAlign: { narrow: 'center' },
      },
    ],
    wide: { browser: [0, 0.5], upload: [1, 0], stream: [1, 1], auth: [2, 0], files: [2, 1], mysql: [3, 1] },
    narrow: { browser: [0.5, 0], upload: [0, 1], stream: [1, 1], auth: [0, 2], files: [1, 2], mysql: [1, 3] },
  },

  'erp-architecture': {
    title: 'ERP System Across Multiple Servers',
    desc: 'Admin, HR and Sales clients go through an Nginx load balancer, which sends each request to the least busy of two ERPNext servers. Both use the ERPNext backend, which saves to a MySQL primary that is copied to a replica as a backup. The OPNsense firewall controls traffic to the clients, the load balancer and MySQL.',
    caption: 'Blue marks OPNsense, the firewall that controls traffic to the clients, the load balancer and MySQL.',
    nodes: [
      { id: 'opnsense', name: 'OPNsense', sub: ['Firewall that', 'controls traffic'], key: true },
      { id: 'clients', name: 'Clients', sub: ['Admin, HR, Sales'] },
      { id: 'nginx', name: 'Nginx', sub: ['Load balancer:', 'least busy server'] },
      { id: 'erpnext', name: 'ERPNext \u00d7 2', sub: ['Two ERP servers'] },
      { id: 'backend', name: 'ERPNext backend', sub: ['Shared by both'] },
      { id: 'primary', name: 'MySQL primary', sub: ['Main database'] },
      { id: 'replica', name: 'MySQL replica', sub: ['Copy of the data,', 'kept as a backup'] },
    ],
    arrows: [
      { from: 'opnsense', to: 'clients', route: { wide: 'hv' } },
      { from: 'opnsense', to: 'nginx', route: { narrow: 'vh' } },
      { from: 'opnsense', to: 'primary', route: { wide: 'hv' } },
      { from: 'clients', to: 'nginx' },
      { from: 'nginx', to: 'erpnext' },
      { from: 'erpnext', to: 'backend' },
      { from: 'backend', to: 'primary' },
      { from: 'primary', to: 'replica' },
    ],
    // Same layout as the project's own diagram: OPNsense on top, reaching down to the clients,
    // the load balancer and MySQL. On phones OPNsense sits beside the clients with one line down.
    wide: { opnsense: [1, 0], clients: [0, 1], nginx: [1, 1], primary: [2, 1], replica: [3, 1], erpnext: [1, 2], backend: [2, 2] },
    narrow: { clients: [0, 0], opnsense: [1, 0], nginx: [0, 1], erpnext: [0, 2], backend: [0, 3], primary: [1, 3], replica: [1, 4] },
  },

  'python-store-application': {
    title: 'Python Store App',
    desc: 'The browser uses the Flask app, which shows Jinja2 pages and checks the stock before completing an order, rolling it back if there is not enough. SQLAlchemy saves the products, categories, customers and orders to SQLite. It all runs with Docker Compose.',
    caption: "Blue marks the Flask app, which checks the stock and rolls the order back if there isn't enough.",
    nodes: [
      { id: 'browser', name: 'Browser', sub: ['Uses the store'] },
      { id: 'flask', name: 'Flask app', sub: ['Checks the stock,', 'rolls back if short'], key: true },
      { id: 'sqlalchemy', name: 'SQLAlchemy', sub: ['Maps Python', 'classes to tables'] },
      { id: 'sqlite', name: 'SQLite', sub: ['Products, orders', 'and customers'] },
    ],
    arrows: [
      { from: 'browser', to: 'flask' },
      { from: 'flask', to: 'sqlalchemy' },
      { from: 'sqlalchemy', to: 'sqlite' },
    ],
    // The arrow into the group comes in from the top on the left on phones, so the label goes right
    groups: [{ label: 'Docker Compose', nodes: ['flask', 'sqlalchemy', 'sqlite'], labelAlign: { narrow: 'right' } }],
    wide: { browser: [0, 0], flask: [1, 0], sqlalchemy: [2, 0], sqlite: [3, 0] },
    narrow: { browser: [0, 0], flask: [0, 1], sqlalchemy: [1, 1], sqlite: [1, 2] },
  },

  'self-hosted-server': {
    title: 'Home Server',
    desc: 'A visitor opens the site, Cloudflare takes the request and sends it through a Cloudflare Tunnel to my Ubuntu home server, which runs the portfolio and the store in Docker containers. No ports are open on my router.',
    caption: 'Blue marks the Cloudflare Tunnel: no open ports on my router.',
    nodes: [
      { id: 'visitor', name: 'Visitor', sub: ['Opens the site'] },
      { id: 'cloudflare', name: 'Cloudflare', sub: ['Handles DNS,', 'takes the request'] },
      { id: 'tunnel', name: 'Cloudflare Tunnel', sub: ['Links Cloudflare', 'to my server'], key: true },
      { id: 'server', name: 'Home server', sub: ['Ubuntu Server'] },
      { id: 'docker', name: 'Docker', sub: ['portfolio and', 'store containers'] },
    ],
    arrows: [
      { from: 'visitor', to: 'cloudflare' },
      { from: 'cloudflare', to: 'tunnel' },
      { from: 'tunnel', to: 'server' },
      { from: 'server', to: 'docker' },
    ],
    wide: { visitor: [0, 0], cloudflare: [1, 0], tunnel: [2, 0], server: [3, 0], docker: [3, 1] },
    narrow: { visitor: [0, 0], cloudflare: [0, 1], tunnel: [0, 2], server: [0, 3], docker: [0, 4] },
  },
}
