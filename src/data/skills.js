// Skills shown in the "What I work with" section.
// learning: true marks the group I'm still learning (drawn in blue).

export const skillGroups = [
  {
    heading: 'Cloud and DevOps',
    skills: ['AWS (EC2, GuardDuty)', 'Azure', 'Docker', 'Docker Compose', 'Terraform', 'Packer', 'Ansible', 'Jenkins', 'Git, GitHub, GitLab'],
  },
  {
    heading: 'Systems and networking',
    skills: ['Linux', 'Ubuntu Server', 'Windows Server', 'TCP/IP', 'OPNsense', 'Nginx', 'Cloudflare Tunnels', 'VirtualBox'],
  },
  {
    heading: 'Security',
    skills: ['AWS GuardDuty', 'Trivy image scans', 'Firewall rules', 'Password hashing', 'SQL injection testing'],
  },
  {
    heading: 'Languages',
    skills: ['Python', 'Bash', 'SQL', 'JavaScript'],
  },
  {
    heading: 'Apps and data',
    skills: ['React', 'Node.js', 'Flask', 'MySQL', 'Redis', 'pandas', 'Tableau', 'JMeter'],
  },
  {
    heading: 'Learning now',
    learning: true,
    skills: ['Kubernetes', 'Redpanda (Kafka)', 'Local AI with Ollama'],
  },
]

// Shown as one full-width line under the skill groups
export const certifications = [
  'Google IT Support Foundations, NPower Canada (2023)',
  'CompTIA A+ and Security+ (in progress)',
]
