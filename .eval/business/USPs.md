# Unique selling propositions

_Each USP is sourced to a business document (verbatim) and mapped to the components that deliver it._

## Minimal chat interface

A minimal web chat interface for talking to a large language model, aimed at people who want a quick, clean chat without the full ChatGPT site.

- **Sources:**
  - `about.md`: "Chatgpt Demo is a minimal web chat interface for talking to a large language model."
  - `about.md`: "Users are individuals who want a quick, clean chat without the full ChatGPT site."
- **Delivered by:** _no linked components_

## Streaming responses

Answers stream into a conversation view one message at a time.

- **Sources:**
  - `about.md`: "The answer streams back into a conversation view, one message at a time."
- **Delivered by:** _no linked components_

## No account or database

Conversations are kept in the browser only, with no account or database.

- **Sources:**
  - `about.md`: "The conversation is kept in the browser only; there is no account and no database."
- **Delivered by:** _no linked components_

## Configurable chat settings

Users can change the system prompt and the model.

- **Sources:**
  - `about.md`: "Settings let the user change the system prompt and the model."
- **Delivered by:**
  - `src/components/SystemRoleSettings::SystemRoleSettings`, matched on name "system" in SystemRoleSettings; name "setting" in SystemRoleSettings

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
