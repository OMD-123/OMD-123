<picture>
  <source media="(prefers-color-scheme: dark)" srcset="banner/banner-dark.svg">
  <img src="banner/banner-light.svg" width="100%" alt="Om Dandagvhal. Dots flow in from the left out of line, a gate stops the bad ones, and the rest leave in order.">
</picture>

I build backend systems and tools that keep AI agents in check, mostly in TypeScript. I'm in the final year of a B.Tech in IT at SITRC, Nashik, and I graduate in 2027.

**I'm looking for a remote internship or job** in backend or AI agent tooling: [omd4485@gmail.com](mailto:omd4485@gmail.com)

### Projects

**[browser-verified-skill](https://github.com/OMD-123/browser-verified-skill)** · TypeScript<br>
Lets an AI agent drive a real browser, but every action passes a policy gate first. Each run leaves a log you can check, and can be replayed as a plain Playwright script.

**[agent-loop-guard](https://github.com/OMD-123/agent-loop-guard)** · TypeScript · [npm](https://www.npmjs.com/package/agent-loop-guard-js)<br>
Stops an AI agent before it repeats itself forever or makes an unsafe tool call. No dependencies.

**[llm-cost-check](https://github.com/OMD-123/llm-cost-check)** · TypeScript, Python<br>
Tests whether LLM monitoring tools report the cost you are really billed. It found Claude's 1-hour cache writes priced 34% too low in Phoenix, Langfuse and OpenLIT.

### Merged in other people's projects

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

<sub>The banner is drawn dot by dot by [banner.ts](banner/banner.ts).</sub>
