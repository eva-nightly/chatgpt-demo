# Architecture

An Astro application configured for SolidJS, UnoCSS, and selectable SSR deployment adapters. SolidJS components provide the chat interface; Astro API routes handle authentication and streamed chat generation; shared utilities implement request signing and OpenAI request/stream handling.

## Modules

| module | summary | AI |
| --- | --- | --- |
| `(root)` | Configures Astro integrations, deployment adapters, UnoCSS, linting, and JSX typings. | [AI] |
| `plugins` | Provides a build transform that removes marked code blocks from the generation API route. | — |
| `src` | Defines shared chat and error types and types for Astro client environment variables. | — |
| `src/components` | Implements the SolidJS chat interface, settings controls, message rendering, and streaming-response UI. | — |
| `src/pages` | Implements Astro API routes for password verification and streamed chat completion generation. | [AI] |
| `src/utils` | Provides request-signature helpers and OpenAI payload and stream-processing utilities. | — |

## Module dependencies

```mermaid
graph LR
  m0["(root)"] --> m1["plugins"]
  m3["src/components"] --> m2["src"]
  m3["src/components"] --> m5["src/utils"]
  m4["src/pages"] --> m5["src/utils"]
  m5["src/utils"] --> m2["src"]
```

_`[AI]` marks modules with AI/LLM touchpoints (prompt files, model API calls, agent logic)._
