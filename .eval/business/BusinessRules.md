# Business rules

_Each rule is sourced verbatim, marked verifiable (yes/no), and linked to the components it governs._

### Rule 1

Visitors can enter a question in a single text box and receive an answer streamed into the conversation view.

- **Verifiable:** ✅ yes
- **Sources:**
  - `about.md`: "A visitor opens the page and types a question in a single text box."
  - `about.md`: "The answer streams back into a conversation view, one message at a time."
- **Components:** _no linked components_

### Rule 2

Conversations are stored in the browser only; there is no account or database.

- **Verifiable:** ✅ yes
- **Sources:**
  - `about.md`: "The conversation is kept in the browser only; there is no account and no database."
- **Components:** _no linked components_

### Rule 3

Users can change the system prompt and the model in settings.

- **Verifiable:** ✅ yes
- **Sources:**
  - `about.md`: "Settings let the user change the system prompt and the model."
- **Components:**
  - `src/components/SystemRoleSettings::SystemRoleSettings`, matched on name "system" in SystemRoleSettings; name "setting" in SystemRoleSettings

### Rule 4

The site can be configured with a password; use comma-separated values to set multiple passwords. If no password is set, the site is public.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/README.zh-CN.md`: "`SITE_PASSWORD` | 为网站设置密码，支持使用英文逗号创建多个密码。如果未设置，则该网站将是公开的 | `null`"
- **Components:**
  - `src/pages/api/auth::src/pages/api/auth.ts`, matched on name "SITE_PASSWORD" in the code of src/pages/api/auth.ts
  - `src/pages/api/generate::src/pages/api/generate.ts`, matched on name "SITE_PASSWORD" in the code of src/pages/api/generate.ts

## Coverage

- **Statements linked to code:** 3 of 8 · rule: 2/4 · usp: 1/4
- **Artifacts reached from the business:** 3 of 35 linkable artifacts in the scan
- **How the links were made:** candidates from names, paths, routes and endpoints in your own code, confirmed by the model.

### Reach by area

- Other: 1 of 18
- Utils: 0 of 7
- Icons: 0 of 4
- Pages: 2 of 4
- Plugins: 0 of 2

### Linked to nothing (5)

- **usp** Minimal chat interface: No artifact mentions any of: aimed, chat, chatgpt, clean, demo, full, gpt, individual, interface, language, large, minimal, model, people, quick, site, talk, user, want, web.
- **usp** Streaming responses: Everything that matched is shared plumbing rather than something a business statement can be about: parseOpenAIStream (it is a "parse" helper: it changes the shape of a value and decides nothing).
- **usp** No account or database: No artifact mentions any of: account, brows, conversation, database, kept.
- **rule** Visitors can enter a question in a single text box and receive an answer streamed into the conversation view.: Everything that matched is shared plumbing rather than something a business statement can be about: parseOpenAIStream (it is a "parse" helper: it changes the shape of a value and decides nothing).
- **rule** Conversations are stored in the browser only; there is no account or database.: No artifact mentions any of: account, brows, conversation, database, kept, stor.

## Gaps

_None. All material was sourced._
