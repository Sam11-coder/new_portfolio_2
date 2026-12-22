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
    desc: 'A customer picks a product, Purchases checks the stock in Inventory and takes the order, and the products and past sales are saved in a SQLite database so nothing is lost on restart.',
    caption: 'Blue marks the step where the app checks the stock.',
    nodes: [
      { id: 'customer', name: 'Customer', sub: ['Picks a product'] },
      { id: 'purchases', name: 'Purchases', sub: ['Checks the stock,', 'takes the order'], key: true },
      { id: 'inventory', name: 'Inventory', sub: ['Add, update or', 'remove products'] },
      { id: 'data', name: 'SQLite', sub: ['Products and', 'past sales'] },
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
