<picture>
  <source media="(prefers-color-scheme: dark)" srcset="banner/banner-dark.svg">
  <img src="banner/banner-light.svg" width="100%" alt="Om Dandagvhal, next to the Earth drawn in dots. It turns slowly, with Nashik marked and signals flying out from it to other cities.">
</picture>

I build backend systems and tools that keep AI agents in check, mostly in TypeScript. I'm in the final year of a B.Tech in IT at SITRC, Nashik, and I graduate in 2027.

**I'm looking for a remote internship or job** in backend or AI agent tooling: [omd4485@gmail.com](mailto:omd4485@gmail.com)

[Skills](#skills) · [Packages](#packages) · [Projects](#projects) · [Contributions](#contributions) · [Education](#education)

<br>

<a name="skills"></a>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="banner/skills-dark.svg">
  <img src="banner/skills-light.svg" alt="Skills">
</picture>

| Area | What I use |
| --- | --- |
| **Languages** | TypeScript, JavaScript, Python, Go, Rust, SQL, Solidity |
| **Backend** | Node.js, Express, REST, GraphQL, gRPC, WebSocket, BullMQ, Kafka |
| **Data** | MongoDB, PostgreSQL, Redis, Sequelize, DuckDB |
| **Frontend** | React, Next.js, Vite, Tailwind CSS |
| **AI** | Agent guardrails, agent skills, LLM cost tracking, PyTorch |
| **Testing and tools** | Playwright, Vitest, Jest, Docker, GitHub Actions, OpenTelemetry, Linux |

<br>

<a name="packages"></a>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="banner/packages-dark.svg">
  <img src="banner/packages-light.svg" alt="Packages">
</picture>

Published on npm:

| Package | What it does |
| --- | --- |
| [agent-loop-guard-js](https://www.npmjs.com/package/agent-loop-guard-js) | Stops AI agents that repeat themselves or make unsafe tool calls |
| [browser-verified-skill](https://www.npmjs.com/package/browser-verified-skill) | Browser automation for AI agents, with a policy gate and a log of every run |
| [@omdd/omd-ts-debounce](https://www.npmjs.com/package/@omdd/omd-ts-debounce) | Debounce, throttle and string helpers, with no dependencies |

<br>

<a name="projects"></a>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="banner/projects-dark.svg">
  <img src="banner/projects-light.svg" alt="Projects">
</picture>

### AI agents and LLM tools

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="banner/agent-dark.svg">
  <img src="banner/agent-light.svg" width="100%" alt="A cartoon in dots. A robot fills in a web page. A dangerous button refuses it, so it presses the safe one, and each step is ticked off in a log.">
</picture>

| Project | What it does | Built with |
| --- | --- | --- |
| [browser-verified-skill](https://github.com/OMD-123/browser-verified-skill) | Lets an AI agent drive a real browser, but every action passes a policy gate first. Runs can be replayed as plain Playwright scripts | TypeScript, Playwright |
| [agent-loop-guard](https://github.com/OMD-123/agent-loop-guard) | Stops runaway loops, prompt injection and unsafe tool calls before they run | TypeScript |
| [llm-cost-check](https://github.com/OMD-123/llm-cost-check) | Tests whether LLM monitoring tools report the cost you are really billed | TypeScript, Python |

### Backend and distributed systems

| Project | What it does | Built with |
| --- | --- | --- |
| [sequelize-strong-migrations](https://github.com/OMD-123/sequelize-strong-migrations) | Catches database migrations that would lock a table or break a deploy, in CI | TypeScript |
| [flashsync-invalidator](https://github.com/OMD-123/flashsync-invalidator) | Clears stale caches when a product sells out during a flash sale | Rust, gRPC |
| [db-sharding-replication](https://github.com/OMD-123/db-sharding-replication) | Sharding and replication you can run, to see the consistency trade-offs | JavaScript |
| [distributed-web-crawler-ts](https://github.com/OMD-123/distributed-web-crawler-ts) | A web crawler that shares its work between workers | TypeScript, Kafka |
| [container-scheduler-mern-ts](https://github.com/OMD-123/container-scheduler-mern-ts) | A small container scheduler, modelled on Kubernetes | TypeScript, MongoDB |
| [ad-serving-platform](https://github.com/OMD-123/ad-serving-platform) | Simulates real-time bidding for ads | TypeScript, React |
| [distributed-task-orchestrator-ts](https://github.com/OMD-123/distributed-task-orchestrator-ts) | Runs tasks by priority and keeps their state | TypeScript |
| [request-anomaly-guard](https://github.com/OMD-123/request-anomaly-guard) | Express middleware that blocks unusual request patterns | JavaScript |
| [notification-dedup](https://github.com/OMD-123/notification-dedup) | Stops the same email, SMS or push message going out twice | TypeScript |
| [elevator-system](https://github.com/OMD-123/elevator-system) | Schedules several elevators at once | TypeScript, React |
| [backend-systemdesign-playground](https://github.com/OMD-123/backend-systemdesign-playground) | Classic system design problems, each with a write-up and working code | Python |

**One backend system at a time**, a series: [rate limiter](https://github.com/OMD-123/advance-backend-day1-rate-limiter) · [JWT auth](https://github.com/OMD-123/advance-backend-day2-jwt-auth) · [GraphQL gateway](https://github.com/OMD-123/advance-backend-day3-graphql-gateway) · [notifications](https://github.com/OMD-123/advance-backend-day4-notification-system) · [job queue](https://github.com/OMD-123/advance-backend-day5-job-queue)

### Machine learning

| Project | What it does | Built with |
| --- | --- | --- |
| [undertone-multimodal-sentiment](https://github.com/OMD-123/undertone-multimodal-sentiment) | Reads a post's caption, image and voice together to judge its mood, and checks for sarcasm | Python, React |
| [bird-cbam-classifier](https://github.com/OMD-123/bird-cbam-classifier) | Tells 200 bird species apart from a photo | PyTorch, Flask |
| [enterpret-feedback-dedup](https://github.com/OMD-123/enterpret-feedback-dedup) | Finds customer feedback that says nearly the same thing | Python |

### Full-stack apps

| Project | What it does | Built with |
| --- | --- | --- |
| [gitHub-like-platform-ts](https://github.com/OMD-123/gitHub-like-platform-ts) | Git hosting with CI, webhooks and code search | TypeScript, MongoDB, BullMQ |
| [ai-code-execution-arena](https://github.com/OMD-123/ai-code-execution-arena) | Coding problems, solved and run in the browser, with leaderboards | TypeScript, React |
| [leetcode-clone-mern-ts](https://github.com/OMD-123/leetcode-clone-mern-ts) | A practice site for coding problems | TypeScript, React |
| [StudyNotion-LMS](https://github.com/OMD-123/StudyNotion-LMS) | An online course platform with video, payments and reviews | JavaScript, React, MongoDB |
| [nashik-startup-map](https://github.com/OMD-123/nashik-startup-map) | A free directory of startups and companies in Nashik, for students and job seekers | TypeScript, React |
| [gods-eyes](https://github.com/OMD-123/gods-eyes) | A live map of flights, ships, air quality and earthquakes around India | JavaScript |
| [omcoin](https://github.com/OMD-123/omcoin) | An ERC-20 token and wallet page on the Sepolia test network | Solidity, React |

[All my repositories](https://github.com/OMD-123?tab=repositories)

<br>

<a name="contributions"></a>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="banner/contributions-dark.svg">
  <img src="banner/contributions-light.svg" alt="Contributions">
</picture>

Merged fixes in other people's projects:

| Project | What I fixed or added |
| --- | --- |
| [Axios](https://github.com/axios/axios/pull/11237) | A request with no URL was sent instead of rejected |
| [K3s](https://github.com/k3s-io/k3s/pull/15074) | The passwd file was written in a random order, which could stop the server from starting |
| [Temporal TypeScript SDK](https://github.com/temporalio/sdk-typescript/pull/2435) | Workers now ignore the messages Node.js sends in `--watch` mode |
| [Apache SkyWalking BanyanDB](https://github.com/apache/skywalking-banyandb/pull/1531) | `HAVING` skipped some blocks of string arrays, so matching rows were missed |
| [Inngest](https://github.com/inngest/inngest/pull/5265) | A run could hang forever when an event it was waiting for arrived twice |
| [Sequelize](https://github.com/sequelize/sequelize/pull/18548) | A `useUnicodeStrings` option for SQL Server |
| [TokenEconomizer](https://github.com/microsoft/TokenEconomizer/pull/246) (Microsoft) | A failed history import crashed instead of reporting the failure |
| [OpenFilm](https://github.com/openfilm/openfilm/pull/517) | A clip with a width but no height exported differently from the preview |

More are in review: [all my pull requests](https://github.com/search?q=author%3AOMD-123+-user%3AOMD-123+type%3Apr&type=pullrequests).

<br>

<a name="education"></a>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="banner/education-dark.svg">
  <img src="banner/education-light.svg" alt="Education">
</picture>

B.Tech in Information Technology, SITRC, Nashik (Savitribai Phule Pune University), 2027. CGPA 8.56.

<sub>The animations are drawn dot by dot in TypeScript: [the scripts are here](banner).</sub>
