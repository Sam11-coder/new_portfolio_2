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
// wide     [column, row] of each box on desktop, read left to right. Halves are fine (0.5).
// narrow   [column, row] on phones, read top to bottom. Two columns at most.
// caption  one line under the diagram saying what the blue box is

export const diagrams = {
  'aws-automated-incident-response': {
    title: 'AWS Automated Incident Response',
    desc: "An attacker scans the EC2 honeypot, GuardDuty flags it, and a Python script pulls the attacker's IP from the alert and adds it to a security group rule that blocks it.",
    caption: 'Blue marks the step that blocks the attacker.',
    nodes: [
      { id: 'attacker', name: 'Attacker', sub: ['Scans the server'] },
      { id: 'honeypot', name: 'EC2 honeypot', sub: ['Left open', 'on purpose'] },
      { id: 'guardduty', name: 'GuardDuty', sub: ['Flags the scan'] },
      { id: 'script', name: 'Python script', sub: ['Pulls the IP from', 'the alert'] },
      { id: 'firewall', name: 'Security group', sub: ['Firewall rule', 'blocks the IP'], key: true },
    ],
    arrows: [
      { from: 'attacker', to: 'honeypot' },
      { from: 'honeypot', to: 'guardduty' },
      { from: 'guardduty', to: 'script' },
      { from: 'script', to: 'firewall' },
    ],
    wide: { attacker: [0, 0], honeypot: [1, 0], guardduty: [2, 0], script: [3, 0], firewall: [3, 1] },
    narrow: { attacker: [0, 0], honeypot: [0, 1], guardduty: [0, 2], script: [0, 3], firewall: [0, 4] },
  },

  'ai-job-aggregator': {
    title: 'AI Job Aggregator, the parts that work today',
    desc: 'Job posts come in as events to the Receiver, which checks them against the OpenAPI spec and passes them to Storage, the only service that writes to MySQL; Processing keeps running stats in Redis, and it all runs with Docker Compose.',
    caption: 'Blue marks Storage, the only service allowed to touch the database.',
    nodes: [
      { id: 'posts', name: 'Job posts', sub: ['Come in as events'] },
      { id: 'receiver', name: 'Receiver', sub: ['Checks each event', 'against OpenAPI'] },
      { id: 'storage', name: 'Storage', sub: ['Only service that', 'touches MySQL'], key: true },
      { id: 'mysql', name: 'MySQL', sub: ['Saves the job posts'] },
      { id: 'processing', name: 'Processing', sub: ['Worker that keeps', 'running stats'] },
      { id: 'redis', name: 'Redis', sub: ['Stores the stats'] },
    ],
    arrows: [
      { from: 'posts', to: 'receiver' },
      { from: 'receiver', to: 'storage' },
      { from: 'storage', to: 'mysql' },
      { from: 'storage', to: 'processing' },
      { from: 'processing', to: 'redis' },
    ],
    // The arrow into the group comes in from the top on phones, so the label moves to the right there
    groups: [{ label: 'Docker Compose', nodes: ['receiver', 'storage', 'mysql', 'processing', 'redis'], labelAlign: { narrow: 'right' } }],
    wide: { posts: [0, 0], receiver: [1, 0], storage: [2, 0], processing: [3, 0], mysql: [2, 1], redis: [3, 1] },
    narrow: { posts: [0, 0], receiver: [0, 1], storage: [0, 2], mysql: [1, 2], processing: [0, 3], redis: [1, 3] },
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
    desc: 'The browser uses the upload and stream apps, which check the login token with the auth service before reaching the file service and MySQL; those three sit on a private network with no open ports.',
    caption: 'Blue marks fs-service, the container I wrote the Dockerfile for.',
    nodes: [
      { id: 'browser', name: 'Browser', sub: ['Upload or watch'] },
      { id: 'upload', name: 'Upload app', sub: ['Takes new videos'] },
      { id: 'stream', name: 'Stream app', sub: ['Plays videos in', 'chunks'] },
      { id: 'auth', name: 'Auth service', sub: ['Checks the login', 'token first'] },
      { id: 'files', name: 'fs-service', sub: ['Stores the videos', 'My part: Dockerfile'], key: true },
      { id: 'mysql', name: 'MySQL', sub: ['On a named volume'] },
    ],
    arrows: [
      { from: 'browser', to: 'upload' },
      { from: 'browser', to: 'stream' },
      { from: 'upload', to: 'auth' },
      { from: 'stream', to: 'auth' },
      { from: 'auth', to: 'files' },
      { from: 'auth', to: 'mysql' },
    ],
    // The full label would cross the arrow into Auth on phones, so it's shorter there
    groups: [{ label: { wide: 'Private network, no open ports', narrow: 'Private network' }, nodes: ['auth', 'files', 'mysql'] }],
    wide: { browser: [0, 0.5], upload: [1, 0], stream: [1, 1], auth: [2, 0.5], files: [3, 0], mysql: [3, 1] },
    narrow: { browser: [0.5, 0], upload: [0, 1], stream: [1, 1], auth: [0.5, 2], files: [0, 3], mysql: [1, 3] },
  },

  'erp-architecture': {
    title: 'ERP System Across Multiple Servers',
    desc: 'Every request goes through the OPNsense firewall, which lets it reach only the ERP server it needs and blocks everything else; it all runs in VirtualBox.',
    caption: 'Blue marks OPNsense, which all traffic goes through.',
    nodes: [
      { id: 'request', name: 'Incoming request' },
      { id: 'opnsense', name: 'OPNsense', sub: ['Checks the rules', 'for all traffic'], key: true },
      { id: 'erp', name: 'ERP servers', sub: ['Split across', 'several VMs'] },
      { id: 'blocked', name: 'Blocked', sub: ['Everything else'] },
    ],
    arrows: [
      { from: 'request', to: 'opnsense' },
      { from: 'opnsense', to: 'erp' },
      { from: 'opnsense', to: 'blocked' },
    ],
    groups: [{ label: 'VirtualBox', nodes: ['opnsense', 'erp', 'blocked'] }],
    wide: { request: [0, 0.5], opnsense: [1, 0.5], erp: [2, 0], blocked: [2, 1] },
    narrow: { request: [0.5, 0], opnsense: [0.5, 1], erp: [0, 2], blocked: [1, 2] },
  },

  'python-store-application': {
    title: 'Python Store App',
    desc: 'A customer picks a product, Purchases checks the stock in Inventory and takes the order, and the products and past sales are saved so nothing is lost on restart.',
    caption: 'Blue marks the step where the app checks the stock.',
    nodes: [
      { id: 'customer', name: 'Customer', sub: ['Picks a product'] },
      { id: 'purchases', name: 'Purchases', sub: ['Checks the stock,', 'takes the order'], key: true },
      { id: 'inventory', name: 'Inventory', sub: ['Add, update or', 'remove products'] },
      { id: 'data', name: 'Saved data', sub: ['Products and', 'past sales'] },
    ],
    arrows: [
      { from: 'customer', to: 'purchases' },
      { from: 'purchases', to: 'inventory' },
      { from: 'purchases', to: 'data' },
      { from: 'inventory', to: 'data' },
    ],
    wide: { customer: [0, 0], purchases: [1, 0], inventory: [2, 0], data: [1.5, 1] },
    narrow: { customer: [0, 0], purchases: [0, 1], inventory: [1, 1], data: [0.5, 2] },
  },
}
