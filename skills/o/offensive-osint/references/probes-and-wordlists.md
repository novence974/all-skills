# Probes & Wordlists

> **AAS adaptation:** Read the authorization gate in [the skill](../SKILL.md) before any target request, credential use, or data collection. These are reference examples, not an instruction to run a sweep. Select only explicitly approved targets and techniques; set request, time, byte and concurrency limits and stop on errors or scope changes. Preserve TLS verification. Treat discoveries, pattern matches and historical provider claims as leads, not verified ownership, permission or severity. Minimize personal data and redact credentials before reports; do not send private evidence to public services. Prices, quotas, API shapes and tool availability require current official documentation. Changes and original source hashes are recorded in [the notice](../UPSTREAM-NOTICE.md).

Reference content for the `offensive-osint` skill, originally §16 of the monolithic SKILL.md (refactored 2026-05-02). Section numbers §16.1–§16.24 are kept because SKILL.md cross-references them; the full lists, tables and commands live in the detail files below. Open only the detail file for the section you need.

## How to use these lists

- Select individual entries after scope confirmation. Severity labels are historical review priorities, not automatic findings: verify intended public behavior and actual impact first. A public API spec, SAML metadata, source map, bucket, or cloud function may be intentional.
- Reachability, a status code, a banner, a TXT token, an IP range, or a provider `vulns[]` tag proves neither ownership, permission, tenancy, nor exploitable severity. Corroborate with current organization-controlled evidence and the actual protocol, authentication, configuration and version.
- Do not fetch heap dumps, private environments or sensitive content to manufacture evidence, claim takeover resources during reconnaissance, send unsolicited mail, submit private or token-bearing URLs to public archivers, or run broad CVE-template, error-triggering or oversized-header probes without separate explicit approval.
- Copy-paste commands (§16.13) are placeholders: replace with approved values and confirm individually before running. They use `-sS` (errors shown, TLS verification preserved) and `-m 10`. Before any approved capture set `umask 077` and use a fresh private case directory with exclusive output paths; fixed `/tmp` names in older examples are not safe destinations. Do not follow redirects until each destination is separately approved, and pin reviewed tool versions (e.g. httpx) rather than installing latest.
- Active techniques — the common-prefix subdomain sweep (§16.24), bucket listing, vendor fingerprinting — need separate scope confirmation and a finite DNS/request budget. Passive enumeration and active probing are complementary; the upstream claim that passive misses 20–40% of hosts is unverified and is not a coverage guarantee.

## Section map

Web and API surface — [probes-web-api.md](probes-web-api.md):

- **§16.1 Swagger/OpenAPI** — 27 discovery paths; unauthenticated spec is a review item, not a vulnerability by itself.
- **§16.2 GraphQL** — 13 paths, standard introspection POST body, UI markers (`graphiql`, `playground`, `apollo studio`, `altair`); introspection, field suggestions and batching are schema-discovery observations without a demonstrated authorization or rate-limit failure.
- **§16.4 Security headers** — 6 headers with default vs sensitive-path (`/login`, `/signin`, `/sso`, `/admin`, `/auth`) severities; check effective replacements first (CSP `frame-ancestors` supersedes `X-Frame-Options`); a missing header alone is a hardening observation.
- **§16.5 Always-on HTTP checks** — 15 paths with body match logic (`.git/config`, `.git/HEAD`, `.env`, Apache status/info, `.DS_Store`, phpinfo, Spring actuator env/heapdump, Elasticsearch `_cat/indices`, Jenkins console, Tomcat manager, WordPress installer, `security.txt`); also parse `/robots.txt` `Disallow:` paths as the next-tier wordlist.
- **§16.6 SAML metadata** — 5 paths; reveals `EntityID`, signing certs (public keys, not private-key exposure), `SingleSignOnService`, `NameIDFormat`; intended-public federation metadata is informational.
- **§16.7 SSO prefixes** — `auth`, `login`, `sso`, `idp`, `iam`, `identity`, `accounts`, `oauth` against root and sibling brand domains, plus `/.well-known/openid-configuration` on each approved alive subdomain.
- **§16.9 JS guess-paths** — 12 bundle paths beyond scraped `<script src>`; a public source map is not inherently a high-severity leak.
- **§16.10 Endpoint extraction** — three regex tiers (generic quoted paths, API-biased paths, fully-qualified URLs); dedup on `(method, normalized-path-template)`.
- **§16.11 Internal-host leakage** — regexes for private/loopback IPv4 (validate octets with an IP parser; 127/8 is loopback, not RFC1918), internal DNS suffixes, and Kubernetes `*.svc` names; aggregate per internal subdomain as a recon seed.

Ports, cloud and takeover — [probes-ports-cloud.md](probes-ports-cloud.md):

- **§16.3 High-risk ports** — 44 services with hypothesis severities and rationale (SMB 445, Docker 2375, RDP 3389, Redis 6379, Elasticsearch 9200, MongoDB 27017 marked CRITICAL); Shodan InternetDB is the suggested starting point — verify its current rate limit before use.
- **§16.8 Cloud buckets** — 6 prefixes × 15 suffixes × 47 generic stems (filter stems unless combined with a target-identifying token), S3/GCS/Azure URL templates and first-try S3 regions; HEAD status alone proves neither existence, ownership nor access; severity only from unintended sensitive exposure, no bulk downloads.
- **§16.12 Subdomain takeover** — CNAME patterns and claim signatures for 27 providers; pin an exact fingerprint-database revision, treat signatures as leads (current domain-verification controls may prevent takeover), never claim resources.
- **§16.17 Cloud-native fingerprints** — URL patterns for 21 platforms (Lambda Function URLs, Cloud Run/Functions, Azure Functions/Container Apps, Vercel, Netlify, Cloudflare Workers/Pages, Heroku, Render, Fly.io, Railway, DigitalOcean, AWS App Runner/API Gateway/CloudFront/ALB/Amplify, App Engine); check public-vs-IAM auth and CORS; intentional public invocation is not a finding.
- **§16.18 Container/Kubernetes** — Docker API, K8s API/dashboard, kubelet, etcd, kube-proxy/controller/scheduler, cAdvisor, Helm Tiller ports and probes; public registries to check and a per-image scan workflow (pull/`skopeo inspect`, save layers, scan with the §17 secret catalog, inspect history). Reachability is an asset observation, not an authorization bypass.

Commands, email and origin — [probes-curl-email-origin.md](probes-curl-email-origin.md):

- **§16.13 Copy-paste curl probes** — executable forms of §16.5/§16.7/§16.6/§16.8/§16.2, read-only secret validators (§23 in [secret-validators.md](secret-validators.md) owns validator guidance), httpx bulk triage, and evidence capture with SHA-256. No heapdump download by default; HTTP status alone does not establish access (e.g. Tomcat manager).
- **§16.14 Email security** — SPF (`-all`/`~all`/`?all` semantics, 12 `include:`→SaaS mappings, ten DNS-lookup limit per RFC 7208 §4.6.4), DMARC policy/alignment/reporting-vendor inference, DKIM selector guessing (missing guesses prove nothing; use selectors from an approved signed message), BIMI, MTA-STS, TLS-RPT, DNSSEC, MX→IdP table, and a full PowerShell parallel (PS 5.1 `Resolve-DnsName` rejects `-Type CAA`; use PS 7+ or `nslookup -type=CAA`). `p=none` is a monitoring policy — do not claim successful impersonation without alignment and receiver evidence.
- **§16.15 Origin/CDN bypass** — Cloudflare/Akamai/Fastly/CloudFront ranges and ASNs, DNS history, certificate SAN pivot, favicon mmh3 and JARM correlation, Host-header validation, auxiliary subdomains that often skip the CDN. Matching content is only a candidate correlation (shared hosting, copies, caches); confirm ownership and scope independently. Historical pricing/quota claims for SecurityTrails, Validin, RiskIQ and Censys must be re-verified.

Platforms, DNS and archives — [probes-platforms-dns-archive.md](probes-platforms-dns-archive.md):

- **§16.16 Vendor fingerprints** — fingerprint paths and historical KEV CVE associations for 24 edge products (Citrix, F5, Cisco ASA, Ivanti/Pulse, FortiGate, Palo Alto, VMware Horizon/vCenter/ESXi, Exchange, WatchGuard, SonicWall, Sophos, Check Point, ManageEngine, Confluence, Jira, GitLab, Telerik, ScreenConnect, SolarWinds, Kaseya, IIS, Cisco Smart Install); verify version and current KEV status before any finding; Nuclei technology templates only — no automatic broad CVE sweep.
- **§16.19 CI/CD exposure** — Jenkins, GitLab, GitHub Actions, CircleCI, TeamCity, Bamboo, Drone, Travis, Argo CD, Tekton, Spinnaker, Buildkite; review workflow permissions, external-contribution trust boundaries and secret handling without copying secret values.
- **§16.20 Documentation/wiki leaks** — 18 public-share platforms (Notion, Confluence, Trello, Asana, ReadTheDocs, GitBook, Miro, Lucidchart, Figma, etc.) with `site:` dorks.
- **§16.21 WHOIS/RDAP** — current and historical sources, fields to extract, reverse-WHOIS pivots; registrant contact data is personal data — minimize it.
- **§16.22 DNS catalog** — record-type dump, 39 TXT verification tokens as candidate service associations (stale records do not prove current tenancy), autodiscover-in-Microsoft-ranges as a hosting lead only (never `M365_CONFIRMED` from IP space alone; corroborate via approved OIDC issuer), CAA and SOA-serial caveats.
- **§16.23 Wayback CDX** — query syntax, filters, snapshot fetch/diff, archived-JS secret scanning (§17), and the legacy-extension pivot (`.asp`/`.php`/`.jsp`/`.cfm`/`.aspx`/config formats) when `*.js` returns empty on server-rendered sites.
- **§16.24 Common-prefix sweep** — 130 ordered prefixes with PowerShell, bash/dig and puredns recipes and what to extract from each hit (ASN association lead, vendor-fingerprint flags, §16.1–16.10 and §16.5 seeds, public-intranet candidates).

## Detail Files

- `references/probes-web-api.md` — §16.1–16.2, §16.4–16.7, §16.9–16.11: Swagger/GraphQL paths and introspection body, header table, always-on path match logic, SAML/SSO lists, JS paths, endpoint and internal-host regexes. Open when probing a webapp's API/docs surface or extracting endpoints from JS.
- `references/probes-ports-cloud.md` — §16.3, §16.8, §16.12, §16.17–16.18: 44-port table, bucket permutations and provider templates, 27 takeover fingerprints, cloud-native URL patterns, container/Kubernetes probes and registry workflow. Open for port triage, bucket candidates, takeover checks, or platform identification.
- `references/probes-curl-email-origin.md` — §16.13–16.15: copy-paste curl/httpx/evidence commands, full SPF/DMARC/DKIM/BIMI/MTA-STS/DNSSEC audit with PowerShell parallel, CDN origin-discovery techniques. Open when you need an executable probe, an email-security audit, or origin candidates.
- `references/probes-platforms-dns-archive.md` — §16.16, §16.19–16.24: vendor fingerprint/CVE table, CI/CD and doc-leak surfaces, WHOIS/RDAP, DNS/TXT catalog, Wayback CDX, prefix-sweep wordlist and recipes. Open for perimeter-product identification, SaaS-tenancy inference from DNS, archive mining, or subdomain sweeps.
