// Site-wide content. Edit here; components read from this file.

export const SITE_TITLE = 'Trisatya';
export const SITE_DESCRIPTION =
	'Backend engineer running a one-person cloud: single sign-on, observability, an MCP tool server and a Telegram assistant on one small VPS, all deployed from git.';

export const PERSON = {
	name: 'Trisatya',
	fullName: 'Trisatya Elisa Mintar Manurung',
	role: 'Backend engineer',
	location: 'Indonesia',
	tagline:
		'I build backend systems at work. After hours I run a small cloud of my own, to see what really happens between git push and a page that loads.',
};

export type ServiceKey = 'grafana' | 'workbench' | 'keycloak' | 'satya-bot' | 'docs';

// The machines on the rack. `key` matches services.<key> in /status/status.json.
export const SERVICES: {
	key: ServiceKey;
	name: string;
	host: string;
	url?: string; // no url: shown without a link
	role: string;
	blurb: string;
	tags: string[];
}[] = [
	{
		key: 'keycloak',
		name: 'Keycloak',
		host: 'auth.trisatya.dev',
		url: 'https://auth.trisatya.dev',
		role: 'Single sign-on',
		blurb:
			'One account for everything here. OIDC clients for Grafana and workbench, OTP and brute-force protection for admins, a nightly pg_dump.',
		tags: ['Keycloak 26', 'PostgreSQL 18', 'OIDC', 'TOTP'],
	},
	{
		key: 'grafana',
		name: 'Grafana',
		host: 'grafana.trisatya.dev',
		url: 'https://grafana.trisatya.dev',
		role: 'Observability',
		blurb:
			'Prometheus metrics and Loki logs from every container, shipped by Alloy. Dashboards for Keycloak; sign-in through Keycloak.',
		tags: ['Prometheus', 'Loki', 'Alloy', 'Grafana 13'],
	},
	{
		key: 'workbench',
		name: 'workbench',
		host: 'mcp.trisatya.dev',
		url: 'https://mcp.trisatya.dev',
		role: 'MCP tool server',
		blurb:
			'One MCP endpoint for AI agents in front of many integrations, with per-user OAuth and encrypted tokens. Self-hosted fork of an MIT project, plus plugins I wrote: web search, exchange rates, a calculator and forecaster, and this VPS’s status.',
		tags: ['MCP', 'Fastify', 'Chromium', 'SQLite'],
	},
	{
		key: 'satya-bot',
		name: 'satya-bot',
		host: 'Telegram · private',
		role: 'Telegram assistant',
		blurb:
			'Messages me when a service here goes down or comes back, and answers questions with Claude. It has no tools of its own: it borrows them from workbench over MCP, read-only.',
		tags: ['Go', 'Claude', 'MCP client', 'SQLite'],
	},
	{
		key: 'docs',
		name: 'docs',
		host: 'docs.trisatya.dev',
		url: 'https://docs.trisatya.dev',
		role: 'Field manual',
		blurb:
			'Everything on this page, written down for someone seeing it for the first time: how each service works, how to deploy, restore and rotate a key, and what broke. A static site behind oauth2-proxy; any account in the realm may read it.',
		tags: ['Astro Starlight', 'oauth2-proxy', 'OIDC + PKCE'],
	},
];

// The layer under the services: not on the rack, but everything stands on it.
export const FOUNDATION: { title: string; kicker: string; text: string; tags: string[] }[] = [
	{
		kicker: 'DNS as code',
		title: 'Cloudflare, managed by Terraform',
		text: 'Six proxied records, one line each in a Terraform file. A new subdomain is a commit and a terraform plan, not a click in a dashboard.',
		tags: ['Terraform', 'cloudflare 5.29'],
	},
	{
		kicker: 'One front door',
		title: 'Nginx, and only Nginx',
		text: 'The only process on a public port. TLS from Let’s Encrypt; every container binds to 127.0.0.1; a catch-all refuses hostnames it does not know.',
		tags: ['Nginx 1.24', 'certbot'],
	},
	{
		kicker: 'Undo for data',
		title: 'Nightly, restore-tested backups',
		text: 'Keycloak, Grafana, workbench and the bot, packed with their keys between 03:15 and 03:30 and kept for 14 days. The first three have been restored into a throwaway container to prove it.',
		tags: ['pg_dump', 'SQLite backup', 'cron'],
	},
];

// Chapters of the docs site (docs repo, src/content/docs/*), with page counts.
export const MANUAL: { title: string; text: string; pages: number }[] = [
	{ title: 'Mulai di sini', text: 'the big picture in three flows', pages: 1 },
	{ title: 'Membangun dari nol', text: 'from a bare VPS to this', pages: 4 },
	{ title: 'Aplikasi', text: 'one page per service, with how to use it', pages: 6 },
	{ title: 'Operasional', text: 'deploy, DNS, backup, secrets, incidents', pages: 6 },
	{ title: 'Referensi', text: 'a glossary for the jargon', pages: 1 },
];

// What was built, in order. Dates come from the repositories' git history.
export const LOGBOOK: { date: string; title: string; text: string; tag: string }[] = [
	{
		date: '2026-11-12',
		tag: 'infra',
		title: 'A bare VPS becomes a platform',
		text: 'Docker Compose per service, Nginx with Let’s Encrypt, Cloudflare in front. Keycloak and PostgreSQL for sign-in. Every repo deploys itself from GitHub Actions with a health check and automatic rollback.',
	},
	{
		date: '2026-11-13',
		tag: 'ops',
		title: 'Seeing inside: metrics, logs, backups',
		text: 'Prometheus, Loki, Alloy and Grafana. Nightly, restore-tested backups for every database. SSH hardened to keys only. This site went live, reading the VPS’s health every minute.',
	},
	{
		date: '2026-11-13',
		tag: 'mcp',
		title: 'A Grafana plugin for workbench',
		text: 'Agents can search dashboards and run Prometheus and Loki queries through Grafana, with a read-only service account.',
	},
	{
		date: '2026-11-30',
		tag: 'bot',
		title: 'satya-bot: alerts, then a Claude on Telegram',
		text: 'Started as a Go bot that pings me when a service goes down. By evening it answered questions with Claude, remembered conversations in SQLite, read photos and PDFs, and had a slower /riset mode that cross-checks sources.',
	},
	{
		date: '2026-11-30',
		tag: 'mcp',
		title: 'The bot gets its hands from workbench',
		text: 'Status, exchange rates, a calculator, forecasting and web search moved into workbench plugins, so every agent can use them. The bot connects as an MCP client and may only run tools labelled read.',
	},
	{
		date: '2026-12-01',
		tag: 'incident',
		title: 'The 415 MB layer that would not download',
		text: 'A routine deploy hung for an hour. Root cause: a Dockerfile that rebuilt Chromium on every change, meeting a slow path behind the registry CDN. Reordered the layers; the next deploy took about a minute.',
	},
	{
		date: '2026-12-01',
		tag: 'bot',
		title: 'Searching the whole web',
		text: 'Web search through Tavily replaced the bot’s Wikipedia lookups, and /usage now shows what is left of each API quota.',
	},
	{
		date: '2026-12-01',
		tag: 'infra',
		title: 'DNS becomes code',
		text: 'The Cloudflare records moved into Terraform, imported without downtime. A new subdomain is now a reviewed one-line change. Nginx got a catch-all, after a fresh subdomain briefly showed the Keycloak sign-in page.',
	},
	{
		date: '2026-12-02',
		tag: 'docs',
		title: 'A field manual behind the front door',
		text: 'docs.trisatya.dev: every service, runbook and incident written up in Bahasa Indonesia, for someone new. oauth2-proxy sends visitors to Keycloak first, and the image is built on the server so the docs never sit in a public registry.',
	},
];

export const TOOLBOX = [
	'Go',
	'Java / Quarkus',
	'Kafka',
	'PostgreSQL',
	'MongoDB',
	'Elasticsearch',
	'Keycloak',
	'gRPC',
	'MCP',
	'Docker',
	'Nginx',
	'Terraform',
	'Cloudflare',
	'GitHub Actions',
	'Grafana stack',
];
