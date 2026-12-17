<div align="center">

<a href="https://www.kaicalls.com?utm_source=github&utm_medium=readme">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/hero-dark.png">
    <img src="assets/hero-light.png" alt="KaiCalls. Kai makes and answers calls. One MCP server gives your agent a phone." width="100%">
  </picture>
</a>

<br><br>

[![MCP Registry](https://img.shields.io/badge/MCP_Registry-com.kaicalls%2Fkaicalls-2563EB?style=flat-square)](https://registry.modelcontextprotocol.io/v0/servers?search=com.kaicalls/kaicalls)
[![Transport](https://img.shields.io/badge/transport-streamable_HTTP-111827?style=flat-square)](#connect-in-one-minute)
[![License: MIT](https://img.shields.io/badge/license-MIT-111827?style=flat-square)](LICENSE)

**[Connect](#connect-in-one-minute)** · **[See a real call](#a-real-call)** · **[What Kai does](#what-kai-does)** · **[All tools](#all-tools)** · **[kaicalls.com](https://www.kaicalls.com?utm_source=github&utm_medium=readme)**

</div>

---

Your agent can write, search and code. It still can't pick up a phone. **KaiCalls fixes that.**

Hand Kai a business's number and a question. Kai places the call, works the phone menu, asks, and your agent gets back what the business said, in writing, with the transcript and recording. The same server runs the other direction too: give a business a phone line, and Kai answers it like a secretary, takes the details and texts the owner.

It's a hosted MCP server. Nothing to install, no telephony to wire up, no carrier account. Connect, sign in, call.

## Connect in one minute

| Client | How |
|---|---|
| **Claude** | **[Add KaiCalls to Claude](https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=KaiCalls&connectorUrl=https%3A%2F%2Fwww.kaicalls.com%2Fapi%2Fmcp)**, press Add, sign in. Owners can [add it for the workspace](https://claude.ai/admin-settings/connectors?modal=add-custom-connector&connectorName=KaiCalls&connectorUrl=https%3A%2F%2Fwww.kaicalls.com%2Fapi%2Fmcp). |
| **ChatGPT** | Open the [KaiCalls app](https://chatgpt.com/plugins/plugin_asdk_app_6a39991eaf2c8191b140983518666545) and press Connect. |
| **Cursor** | **[Add to Cursor](https://cursor.com/install-mcp?name=kaicalls&config=eyJ1cmwiOiAiaHR0cHM6Ly93d3cua2FpY2FsbHMuY29tL2FwaS9tY3AifQ%3D%3D)** |
| **VS Code** | **[Install in VS Code](https://insiders.vscode.dev/redirect/mcp/install?name=kaicalls&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A//www.kaicalls.com/api/mcp%22%7D)** |

**Have Claude phone a business for you.** Install the Claude Code plugin, then ask: *"Call Luigi's on Main St and order a large pepperoni for pickup at 7."* The `call-for-me` skill writes the brief, Kai places the call, Claude follows the live transcript, steers Kai mid-call and reports the result. Ask it to wait on hold and Kai rings you when a person picks up. No phone account, voice key or Docker.

**Put Kai on your business phone in one prompt.** Install the Claude Code plugin, then ask: *"Put Kai on a phone number for my business."* The plugin's skill runs one tool, `set_up_business`, which saves the business, reads its website and returns the live number once the owner has paid. Run it twice and it still never buys a second number.

```bash
# Claude Code plugin (server + call-for-me and business-line skills)
claude plugin install kaicalls --marketplace KaiCalls/kaicalls-mcp

# Codex
codex mcp add kaicalls --url https://www.kaicalls.com/api/mcp && codex mcp login kaicalls
```

From a terminal:

```bash
# Hermes Agent
hermes plugins install kaicalls

# Gemini CLI
gemini extensions install https://github.com/KaiCalls/kaicalls-mcp

# Claude Code
claude mcp add --transport http kaicalls https://www.kaicalls.com/api/mcp
```

Any other MCP client takes the same remote server:

```json
{
  "mcpServers": {
    "kaicalls": {
      "url": "https://www.kaicalls.com/api/mcp"
    }
  }
}
```

You sign in with OAuth the first time a tool runs. Headless agents and gateways skip the browser and send a key from **Settings → API Keys**:

```http
Authorization: Bearer kc_live_xxxxxxxxxxxxxxxxxxxx
```

<details>
<summary><b>Cline, Docker over stdio, and the three endpoints</b></summary>

<br>

**One server, three doors.** Same accounts, same sign-in, same keys.

| Endpoint | Tools | Use it for |
|---|---:|---|
| `https://www.kaicalls.com/api/mcp/calls` | 19 | An agent that calls businesses and reports back. The smallest, sharpest tool list. |
| `https://www.kaicalls.com/api/mcp` | 200+ | Everything on an account: calls, inbox, leads, texts, agent config, numbers, billing. |
| `https://www.kaicalls.com/api/mcp/acquisition` | 38 | Taking a new business from "I keep missing calls" to a working line. |

**Cline.** Add this in `cline_mcp_settings.json`. The type must be the camelCase `streamableHttp`; anything else falls back to SSE and fails with a 405.

```json
{
  "kaicalls": {
    "url": "https://www.kaicalls.com/api/mcp",
    "type": "streamableHttp",
    "headers": { "Authorization": "Bearer kc_live_YOUR_KEY" }
  }
}
```

**stdio clients.** This repo ships a dependency-free bridge:

```bash
docker build -t kaicalls-mcp .
docker run -i --rm -e KAICALLS_API_KEY=kc_live_... kaicalls-mcp
# or without Docker
KAICALLS_API_KEY=kc_live_... node stdio-proxy.mjs
```

`initialize` and `tools/list` work without a key; `tools/call` needs one. Full walkthroughs: [`docs/quickstart.md`](docs/quickstart.md), [`docs/authentication.md`](docs/authentication.md), [`llms-install.md`](llms-install.md).

</details>

## A real call

One sentence from the user. Two tool calls. Eighty-one seconds on the phone with a car dealer. This is the actual result, with the number masked.

<div align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/demo-dark.png">
  <img src="assets/demo-light.png" alt="A user asks their agent to call a Toyota dealer about an oil change. The agent runs make_call and check_call_status. After an 81-second call, the dealer's answer comes back: $89.95 plus tax, appointments recommended, same-day available." width="88%">
</picture>
</div>

Try it with a ready-made task: **[check stock and total price](examples/stock.md)** or **[find open appointment times](examples/times.md)**.

## What Kai does

### Kai makes calls

For agents that need something only a phone call gets.

- **`make_call`** dials a business with your question in `context`. Kai works the phone tree and asks.
- **`check_call_status`** shows the live transcript while the call runs, then returns the outcome.
- **`send_call_note`** steers Kai mid-call. **`answer_call_question`** answers when Kai needs something from you.
- **`make_call`** with `hold_for_me` waits on hold and connects you when a person picks up; with `connect_me` it rings your phone and bridges you in.
- **`make_call`** with `report_language` gets the answer back in your language while Kai speaks English on the line.
- **`get_transcript`** and **`get_call_recording`** hand you the full record.
- **`join_meeting`** sends Kai into Zoom, Meet, Teams or Webex to take notes.

### Kai answers calls

For a business that can't get to every ring.

- **`set_up_phone_system`** turns a number into a phone system: the team's phones ring first and Kai answers what they miss.
- **`get_inbox`** answers "what did I miss?" in one read: who called and what they wanted.
- **`list_leads`**, **`list_voicemails`** and **`send_sms`** run the follow-up.
- **`update_agent_config`** changes the greeting, prompt and voice. **`rollback_config`** rolls the greeting, prompt, voice and model back to a saved version.
- **`buy_number`**, **`attach_number`** and **`set_owner_phone`** get a line live from a chat window.
- **`run_eval`** grades Kai against saved test conversations before real callers arrive.


### Built to be trusted with a phone

- **Every tool is annotated.** `readOnlyHint`, `destructiveHint`, `idempotentHint` and `openWorldHint` on all of them, so your client knows what can change the world before it asks.
- **Retries are safe.** `make_call` takes an `idempotency_key`; a retry with the same key never places a second call.
- **Calls go to businesses.** Kai calls business lines. A callback to a cell phone needs that business's verified inbound consent for that exact number, and opt-outs always block.
- **Recording is disclosed.** Into a state where everyone on a call must know it is recorded, Kai's first words say so.
- **Changes have a history.** Config edits land in versioned history (`get_change_history`), and `rollback_config` rolls back to a saved version.
- **Scopes are narrow.** API keys carry scopes like `calls:read` and `agents:write`; the calling endpoint exposes only the calling job.

## All tools

The live [server card](https://www.kaicalls.com/.well-known/mcp/server-card.json) lists every tool below and is the source of truth; [`mcp.json`](mcp.json) and [`server-card.json`](server-card.json) in this repo are snapshots. Deeper notes on the core tools are in [`docs/tools.md`](docs/tools.md).

<details>
<summary><b>Calls Kai makes</b> (17)</summary>

| Tool | Scope | | What it does |
|---|---|:-:|---|
| `make_call` | `calls:write` | write | Place an outbound call through a KaiCalls AI agent: call back a customer who previously called this business, give the owner a voice preview, or call on the owner's… |
| `check_call_status` | `calls:read` | read | Check the status of a call by its ID: while it is live, the latest turns and any question Kai is waiting on; after, its outcome and any queued automatic retry. |
| `cancel_call_retry` | `calls:write` | write | Cancel an automatic outbound retry that Kai already queued. |
| `answer_call_question` | `calls:write` | write | Send the person's answer to a live call's pending_question, or decline. |
| `send_call_note` | `calls:write` | write | Send Kai a short note on a live call it is making for the person, to steer it: a detail to mention, a question to add, a preference. |
| `join_call` | `calls:write` | write | Join a live errand call. |
| `list_recent_calls` | `calls:read` | read | List and search the business's calls, newest first, each with who called (when known) and a short summary of what they wanted. |
| `get_transcript` | `calls:read` | read | Get the transcript and summary of a completed call, plus its insights: Kai's lead score for the call, the caller's sentiment, the intake answers collected, who did… |
| `get_coaching` | `calls:read` | read | Coach the business's agent. |
| `teach_coaching_rule` | `agents:write` | write | Teach the agent one rule from a coaching point on a call (get_coaching gives the code and a suggested rule). |
| `share_call_example` | `calls:write` | write | Owner only: publish a finished errand call as a redacted transcript example (no audio, business shown as a category). |
| `unshare_call_example` | `calls:write` | write | Owner only: take a shared call example down. |
| `get_call_recording` | `calls:read` | read | Get the real call recording URL for a call so reviewers can listen to the voice/audio instead of relying only on the transcript. |
| `get_call_page` | `calls:read` | write | Get a shareable page for one finished call, in the business's own branding: the customer-safe recap, next steps and what the caller picked (never notes, recordings or… |
| `join_meeting` | `agents:write` | write | Send Kai into a Zoom, Google Meet, Microsoft Teams or Webex meeting by its link. |
| `get_meeting` | `agents:read` | read | List the meetings Kai was sent into (newest first), or one meeting by id with its live status, minutes used and summary, plus the plan's remaining meeting minutes… |
| `leave_meeting` | `agents:write` | write | Have Kai leave a video meeting it is in, or stop trying to join one. |

</details>

<details>
<summary><b>Calls Kai answers: inbox, leads, messages</b> (16)</summary>

| Tool | Scope | | What it does |
|---|---|:-:|---|
| `list_leads` | `calls:read` | read | List leads for the authenticated business, with optional status/source/agent filters. |
| `get_lead` | `calls:read` | read | Get full details for a single lead by ID, including the latest AI lead score and explanation. |
| `list_voicemails` | `calls:read` | read | List recent voicemails for the authenticated business, including transcripts and recording URLs. |
| `list_sms_messages` | `sms:read` | read | Read SMS and WhatsApp message evidence for accessible businesses (sms:read), including provider message ID, carrier status, delivery/failure timestamps and failure code. |
| `get_inbox` | — | read | Answer "what did I miss?" in one read: the business's calls since a moment (default the last 24 hours, at most 30 days) with who called and what they wanted, every… |
| `open_dashboard` | `calls:read` | read | Show the owner their KaiCalls dashboard right in the chat: an overview of calls, unheard voicemails, texts waiting on a reply, open to-dos and new leads; an inbox… |
| `get_analytics` | `calls:read` | read | Get a dashboard summary (lead counts by status, conversion rate, call volume and duration, top agents, and business outcomes by type) over a recent time window. |
| `upsert_lead` | `leads:write` | write | Create a new lead or update existing leads for the authenticated business, routed through the governed leads API (business access-checked, usage-logged, and audited). |
| `send_sms` | `sms:write` | write | Send a text from an agent's phone line through the governed messaging API. |
| `send_message` | `sms:write` | write | Send one message to a business's customer on the channel you choose: a text (sms) from one of the business's agent lines, or a WhatsApp message from its connected… |
| `find_rebook_customers` | `leads:read` | read | List a business's customers who booked a week last year (for example Thanksgiving week) and have not booked the same week this year, biggest last-year spend first,… |
| `prepare_rebook_customers` | `leads:write` | write | For the customers find_rebook_customers lists as 'not_looked_up', read their name, phone and email from the business's booking system and save them as past customers,… |
| `set_conversation_owner` | `sms:write` | write | Set who answers a customer's text conversation. |
| `get_consent_proof` | `leads:read` | read | Read the consent proof for one phone number at a business: for service texts, marketing texts, calls and WhatsApp, the current status, when consent was given or taken… |
| `list_conversations` | `sms:read` | read | List SMS conversation threads (counterparty timeline metadata) for the authenticated business, most recent first. |
| `get_conversation` | `sms:read` | read | Get a single SMS conversation thread by ID. |

</details>

<details>
<summary><b>Phone line and setup</b> (46)</summary>

| Tool | Scope | | What it does |
|---|---|:-:|---|
| `get_lsa_setup` | `calls:read` | read | Inspect Google LSA account selection and sync freshness, with setup steps. |
| `agency_billing_setup_collection` | `billing:write` | write | Creates the agency's customer record at the payment provider if needed and returns a hosted link where the owner adds a payment method. |
| `request_extra_number` | `billing:write` | write | Reserve an exact pool number and request an owner-only browser review of its recurring extra-line price. |
| `get_extra_number_status` | `numbers:read` | read | Read an owner-authorized extra-number request. |
| `retry_setup` | `numbers:write` | write | Reconcile database pointers for an existing imported signup phone reservation. |
| `get_setup_recovery_status` | `numbers:read` | read | Read an owner-authorized setup recovery request by its business and idempotency key. |
| `get_business_info` | `agents:read` | read | Read back what a business already has: profile details, how many agents are configured, and recent call volume. |
| `get_scam_screening` | `agents:read` | read | Read how the business screens scam calls: the mode (off; label, the default, which answers every call and marks likely scams in the call log; or screen, which sends… |
| `set_scam_screening` | `agents:write` | write | Change how the business screens scam calls, or which numbers are never screened. |
| `get_activation_status` | `agents:read` | read | Read current call readiness and persisted private-test proof for one accessible business. |
| `confirm_notification_destination` | `agents:write` | write | APPROVAL-GATED. |
| `retry_activation_notification` | `agents:write` | write | APPROVAL-GATED. |
| `choose_customer_route` | `numbers:write` | write | APPROVAL-GATED. |
| `set_business_hours` | — | write | Change the business's opening hours, timezone, or one-off closed dates ("we're closed Friday the 27th"). |
| `request_emergency_address` | `numbers:write` | write | Set the emergency (E911) service address for one of the business's phone numbers with the phone carrier, so a 911 call from that line reaches the right dispatcher. |
| `request_number_purchase` | `numbers:write` | write | Buy a specific available phone number for the business from the phone carrier, with the owner's confirmed approval. |
| `get_business_verification` | `workspaces:read` | read | Read tenant-scoped business-verification document references, pending/approved/rejected staff-review states and secure upload requirements. |
| `submit_text_registration` | `billing:write` | write | Reserved submission contract; execution is currently unavailable and returns submission_unavailable without filing. |
| `get_text_registration` | `billing:read` | read | Read where a business stands on its own carrier registration for business texting: saved details (never the EIN; only whether one is on file), payment, filing stage,… |
| `save_text_registration_details` | `billing:write` | write | Save a business's legal name, the name customers know it by (if different), entity type, industry, website, address, authorized contact and what it will text (service… |
| `start_text_registration_checkout` | `billing:write` | write | Create the payment link for a business's own carrier registration (a one-time filing fee plus a monthly campaign fee). |
| `set_branded_caller_id` | `billing:write` | write | File the business name that landlines show when the business's number calls out (caller ID name). |
| `start_own_caller_id` | `numbers:write` | write | Let Kai's outbound calls show a number the person already owns (their cell or an old main line) instead of a KaiCalls line, so people recognize who is calling. |
| `get_own_caller_id` | `numbers:read` | write | Which number Kai's outbound calls show: the person's own verified number or the KaiCalls line. |
| `remove_own_caller_id` | `numbers:write` | write | Stop showing the person's own number on Kai's calls; calls show the KaiCalls line again. |
| `create_customer_workspace` | `workspaces:write` | write | Help a business owner create their KaiCalls account. |
| `set_up_business` | `workspaces:write` | write | Optional line customization: sets the business name and greeting Kai answers with, as the owner requested. |
| `get_setup_checklist` | `workspaces:read` | read | Read where one business stands on setup: plan, phone number, texting registration, WhatsApp, call and lead alerts, connected mailbox for follow-up email, and email… |
| `connect_whatsapp` | `sms:write` | write | Get the one link a business owner opens to put WhatsApp on their KaiCalls number. |
| `get_whatsapp_status` | `sms:read` | read | Check whether WhatsApp is connected on a business's KaiCalls number, read live from the carrier. |
| `get_channel_status` | `sms:read` | read | Read customer channel setup. |
| `get_trust_level` | `agents:read` | read | Read one business's KaiCalls trust level (Sprout, Verified, Trusted, Pro, Partner): the current level, the steps to the next one with progress, what each level… |
| `recheck_trust_level` | `agents:read` | write | Recompute one business's KaiCalls trust level now from its live account activity (card on file, paid bills, days active, real customer calls) and save the result, the… |
| `list_numbers` | `numbers:read` | read | List phone numbers assigned to the accessible business(es), with capability and compliance flags. |
| `get_phone_flow` | `numbers:read` | read | Read how calls ring on the business's hosted phone system: which cells and desk phones ring, for how many seconds, and whether after-hours callers go straight to Kai. |
| `update_phone_flow` | `numbers:write` | write | Replace how calls ring on the business's hosted phone system with a full phone flow: { version: 1, hours: { mode: 'always' \| 'business_hours', afterHours: 'kai' },… |
| `set_up_phone_system` | `numbers:write` | write | Turn the business's number into a hosted phone system: Kai is installed as extension 700, the owner's mobile joins the list of phones to ring first, and calls reach… |
| `get_phone_system_status` | `numbers:read` | read | Read saved phone-system configuration: extension, resource IDs (never secrets), assigned line, and agreement. |
| `add_team_phone` | `numbers:write` | write | Add a teammate's (or the owner's) cell to the phones that ring before Kai answers. |
| `attach_number` | `numbers:write` | write | Assign a phone number already in the KaiCalls registry pool to a business (and optionally route it directly to an agent). |
| `attach_own_twilio_number` | — | write | Have a voice agent answer calls on ONE number from the business's own connected Twilio account, calls only. |
| `detach_own_twilio_number` | — | write | Stop a voice agent answering a number from the business's own connected Twilio account and put back the call setting (VoiceUrl and VoiceMethod) the number had before… |
| `set_owner_phone` | `agents:write` | write | Saves the owner's own mobile number on the business record (the number Kai texts whenever it takes a call for the owner) so Kai can ring it first and so… |
| `detach_number` | `numbers:write` | write | Release a phone number from a business back to the unassigned registry pool. |
| `search_available_numbers` | `numbers:read` | read | Search live carrier inventory. |
| `buy_number` | `numbers:write` | write | Request a real phone-number purchase. |

</details>

<details>
<summary><b>Agent config, knowledge and evals</b> (33)</summary>

| Tool | Scope | | What it does |
|---|---|:-:|---|
| `connect_agent` | `agents:write` | write | Connect an external agent to a business and its signed event outbox. |
| `get_agent_connection` | `agents:read` | read | Discover the external agent connection, signed webhook configuration, scoped API operation catalog, channel readiness and remaining runtime requirements. |
| `disconnect_agent` | `agents:write` | write | Disconnect the external agent and disable its webhook atomically. |
| `agency_report_configure` | `workspaces:write` | write | Sets the weekly or monthly activity report email schedule for an installation and replaces the previous recipient list. |
| `agency_support_acknowledge` | `workspaces:write` | write | Marks an agency incident as acknowledged and assigns its follow-up to you. |
| `list_agents` | `agents:read` | read | List the KaiCalls agents on the authenticated account. |
| `get_operational_settings` | `agents:read` | read | Read the business-level operational setup of a live account: staff alert recipients, SMS/email alert flags, escalation rules, textable send-link entries, and assigned… |
| `configure_staff_alerts` | `agents:write` | write | Save the business's alert contacts and post-call escalation rules. |
| `get_call_disclosures` | `agents:read` | read | Read the recording notice and AI notice callers hear before the greeting, and when each plays: always, state_gated (only for callers in states whose law calls for it,… |
| `set_call_disclosures` | `agents:write` | write | Change the recording notice or AI notice callers hear before the greeting, or when each plays. |
| `get_call_companion` | `agents:read` | read | Read whether the live call companion is on for the business: during a call the secretary texts the caller one page link and puts options, open times, a short details… |
| `set_call_companion` | `agents:write` | write | Turn the live call companion on or off for every assistant of the business. |
| `get_page_branding` | `agents:read` | read | Read the business's own look on the pages made for its calls (the live call companion and the caller's recap): name, logo, accent colour, which sites may embed those… |
| `set_page_branding` | `agents:write` | write | Put the business's own logo, colour and domain on the pages made for its calls, and choose which sites may embed them. |
| `configure_textable_links` | `agents:write` | write | Create or repair the business_links entries used by the send_link/send_sms tools. |
| `configure_agent_business_rules` | `agents:write` | write | Safely add or replace a named operational rules section inside an agent inbound prompt, then route the prompt patch through the governed agent.patch broker. |
| `update_agent_config` | `agents:write` | write | Edit an agent's live runtime configuration — greeting/first message, inbound or SMS prompt, the after-call summary and lead-score instructions, voice, language model,… |
| `request_agent_update` | `agents:write` | write | Change a live agent's name, greeting, prompts, voice, model, call length or call transfer through the approval-gated path, for changes made on the owner's behalf that… |
| `request_config_rollback` | `agents:write` | write | Put a live agent back on a saved earlier version of its configuration (listed by list_config_versions), with the owner's confirmed approval. |
| `list_evals` | `evals:read` | read | List saved test scenarios for an agent (or all accessible agents). |
| `create_eval` | `agents:write` | write | Save a test scenario for one of the business's agents: what a caller says and what the agent's reply must do to pass. |
| `run_eval` | `evals:write` | write | Run a saved test scenario against one of the business's agents and grade the agent's replies: pass eval_id for one scenario, or agent_id for every scenario saved for… |
| `find_voices` | `agents:write` | write | Find the three voices that best match a plain description of what the owner wants (for example 'a Southern man who can also speak Spanish' or 'warm older woman,… |
| `list_voices` | `agents:read` | read | List the curated, credential-free voice catalog (id, display name, accent, language, gender, sample URL) used to configure agent voices. |
| `create_agent` | `agents:write` | write | Create a new KaiCalls agent — the secretary that answers this business’s calls (the live voice agent plus KaiCalls records) — with a system prompt, greeting, voice,… |
| `list_knowledge` | `knowledge:read` | read | List agent knowledge base entries for a business. |
| `upsert_knowledge` | `knowledge:write` | write | Create a new agent knowledge base entry, or update one when `id` is provided. |
| `list_products` | `products:read` | read | List a business's agent product catalog. |
| `upsert_product` | `products:write` | write | Create a new product row, or update one when `id` is provided. |
| `get_agent_config` | `agents:read` | read | Read an agent's settings as the owner edits them: the editable inbound, outbound and text prompts, greeting, voice (with its list_voices id when it has one), model,… |
| `list_config_versions` | `agents:read` | read | List the saved versions of an agent's settings, newest first: what saved each one (source), what changed (diff_summary), who (created_by) and which version a rollback… |
| `get_change_history` | `agents:read` | read | List an agent's recent config-change audit trail (change_type, change_source, old/new value, timestamp) — the same change log the owner hears when they call their… |
| `rollback_config` | `agents:write` | write | Request a rollback to a saved version of the agent settings. |

</details>

<details>
<summary><b>Campaigns and email</b> (14)</summary>

| Tool | Scope | | What it does |
|---|---|:-:|---|
| `list_campaigns` | `calls:read` | read | List outbound call campaigns for the authenticated business. |
| `create_campaign` | `calls:write` | write | Create an outbound call campaign (cadence + lead batch) and optionally launch it immediately. |
| `launch_call_campaign` | `calls:write` | write | Start or resume an existing outbound call campaign so Kai begins calling its leads. |
| `pause_call_campaign` | `calls:write` | write | Pause an outbound call campaign. |
| `list_workflow_templates` | `calls:read` | read | List the cadence/campaign workflow templates KaiCalls can run (standard, aggressive, nurture, custom), including each template's retry interval, defaults (call… |
| `request_email_sender` | `emails:write` | write | Set up a sending address for a business's email campaigns on a domain the business controls (for example mail.example.com). |
| `check_email_sender` | `emails:write` | write | Re-check a sending domain's DNS records with the email delivery provider now and replace its saved verification proof; may finish provider inbound routing, inbox and… |
| `record_email_consent` | `emails:write` | write | Record that existing customers gave the business permission to email them, with evidence_ref saying where that permission came from. |
| `revoke_email_consent` | `emails:write` | write | Take back email permission for existing customers so no campaign can email them. |
| `draft_email_campaign` | `emails:write` | write | Save an email campaign for the business to review: a subject, a plain-text body, the customers to email (lead_ids, each with recorded email permission) and who it… |
| `approve_email_campaign` | `emails:write` | write | An owner or admin of the business approves one exact revision of a drafted email campaign, named by campaign_id and the fingerprint returned by draft_email_campaign… |
| `launch_email_campaign` | `emails:write` | write | Queue an approved email campaign for sending to real customers, within its daily limit. |
| `cancel_email_campaign` | `emails:write` | write | Stop an email campaign so nothing more is sent from it. |
| `get_email_campaign` | `emails:read` | read | Read a business's email campaigns: its sending addresses and their setup readiness, recent campaigns with status, revision fingerprint and outcome counts, and the… |

</details>

<details>
<summary><b>Plans and billing</b> (20)</summary>

| Tool | Scope | | What it does |
|---|---|:-:|---|
| `agency_billing_retry_collection` | `billing:write` | write | Retries payment of an existing open wholesale invoice with the agency's verified payment method. |
| `agency_billing_record_adjustment` | `billing:write` | write | Record an already-issued provider credit note or debit invoice against an existing agency billing line. |
| `agency_billing_set_plan` | `billing:write` | write | Puts a partner-created client on an agency-billed plan, or stops it when plan is null. |
| `agency_billing_set_automatic_collection` | `billing:write` | write | Turns monthly automatic collection of wholesale charges on or off under the accepted terms. |
| `agency_billing_publish_terms` | `billing:write` | write | Publishes a new set of wholesale commercial terms (discount, grace days, document and start date) for one agency, or for all agencies when partnerId is null. |
| `agency_billing_accept_terms` | `billing:write` | write | Accepts published wholesale terms for the agency and applies their discount. |
| `agency_billing_freeze_period` | `billing:write` | write | Calculates and locks the wholesale statement for one closed calendar month (UTC) from the agency's billable client intervals. |
| `agency_billing_collect` | `billing:write` | write | Creates and finalizes the payment provider invoice for a frozen billing period and charges the agency's verified payment method automatically. |
| `get_usage` | `events:read` | read | List recent API usage events (endpoint, method, status code, cost) for the caller's account. |
| `list_plans` | `billing:read` | read | Read the canonical public KaiCalls plan catalog, monthly USD prices and allowances. |
| `get_checkout_status` | `billing:read` | read | Read a Stripe-verified subscription checkout receipt for a business you own. |
| `get_balance` | `billing:read` | read | Get plan terms and usage for accessible businesses. |
| `create_checkout` | `billing:write` | write | Create, or reuse, a secure payment page hosted by Stripe where the business owner pays for a KaiCalls plan from list_plans with their own card. |
| `list_subscription_history` | `billing:read` | read | List the business plan and price changes, newest first: upgrades, downgrades, add-ons and automatic right-size moves. |
| `list_overage_charges` | `billing:read` | read | List the per-period overage-minutes ledger (older per-minute-overage plans only; current plans carry no overage). |
| `list_rightsize_recommendations` | `billing:read` | read | List per-period automatic plan right-size decisions, including the dry_run -> notified -> (kept \| applied \| superseded) lifecycle. |
| `get_billing_contacts` | `billing:read` | read | Read who gets the monthly invoice email for a business. |
| `set_billing_contacts` | `billing:write` | write | Replace the extra addresses that get the monthly invoice email (at most 3; an empty list clears them). |
| `get_subscription` | `billing:read` | read | Read the business's own plan: no_paid_plan, active, or canceling, with the plan name and the renewal or end date. |
| `cancel_subscription` | `billing:write` | write | Cancel the business's plan when the owner asks to. |

</details>

<details>
<summary><b>Webhooks, logs and integrations</b> (20)</summary>

| Tool | Scope | | What it does |
|---|---|:-:|---|
| `request_human_approval` | `approvals:write` | write | Ask a named principal for a specific decision using the provisioned voice approval channel. |
| `get_lsa_account_report` | `calls:read` | read | Read the authorized advertiser's live Google Local Services aggregate account report, including actual spend, currency and charged lead totals. |
| `sync_lsa` | `agents:write` | write | Sync an explicitly selected connected LSA advertiser. |
| `list_lsa_leads` | `calls:read` | read | List synced Google LSA leads, charge and credit states, source IDs and rating details. |
| `get_lsa_conversations` | `calls:read` | read | Read the latest 200 synced Google LSA conversation events for an LSA lead, including customer and advertiser messages. |
| `get_lsa_report` | `calls:read` | read | Report LSA lead counts, types, observed statuses, ratings and credit counts for an explicit UTC window (start inclusive, end exclusive). |
| `send_lsa_reply` | `sms:write` | write | Send an authorized text reply inside an existing Google LSA message lead through the Ads API. |
| `rate_lsa_lead` | `calls:write` | write | Submit an authorized, truthful Google LSA quality survey and return Google's actual bonus-credit decision. |
| `get_callrail` | `integrations:write` | read | Read a business's CallRail call-tracking setup. |
| `manage_callrail` | `integrations:write` | write | Connect CallRail call tracking to a business's line. |
| `get_nimbata` | `integrations:write` | read | Read a business's Nimbata call-tracking setup: the connected Nimbata account, which Nimbata projects feed which business (with when each last synced and how many… |
| `manage_nimbata` | `integrations:write` | write | Connect Nimbata call tracking to a business's line. |
| `agency_installation_revoke_approval` | `workspaces:write` | write | Withdraws one of the client owner's earlier approvals. |
| `request_transcript_webhook` | `webhooks:write` | write | Create or update a webhook that receives the business's completed-call events (which can include transcripts) at a URL the business controls. |
| `get_webhook` | `webhooks:read` | read | List the configured outbound webhook(s) for a business, including supported event types. |
| `set_webhook` | `webhooks:write` | write | Create or update a business outbound webhook (URL + subscribed events). |
| `delete_webhook` | `webhooks:write` | write | Remove a business outbound webhook by ID. |
| `list_observability_events` | `events:read` | read | List a business-scoped timeline of compact call-runtime events and redacted integration-delivery attempts. |
| `list_tool_execution_logs` | `events:read` | read | List per-call voice-agent tool execution traces — outcome, latency, timeout, and a redacted result preview for each routed tool call. |
| `report_issue` | `support:write` | write | Report a problem with your KaiCalls agent, phone number, billing, or account. |

</details>

<details>
<summary><b>Agencies</b> (51)</summary>

| Tool | Scope | | What it does |
|---|---|:-:|---|
| `agency_profile_bootstrap` | `workspaces:write` | write | Registers a new agency for the signed-in user and makes them its owner, using the given brand and support details. |
| `agency_profile_update` | `workspaces:write` | write | Replaces the agency brand, support details and requested commercial mode. |
| `agency_profile_invite` | `workspaces:write` | write | Creates a staff invitation for an email address with the admin, operator or reader role and returns a one-time invite link that expires in 7 days. |
| `agency_profile_accept_invite` | `workspaces:write` | write | Joins the agency using the token from an invite link. |
| `agency_profile_revoke_invite` | `workspaces:write` | write | Cancels a pending staff invitation so its link can no longer be used. |
| `agency_profile_assign` | `workspaces:write` | write | Gives an active agency staff member access to one client business with the admin or member business role. |
| `agency_profile_unassign` | `workspaces:write` | write | Removes a staff member's agency assignment to one client business, and removes the business membership if this assignment created it. |
| `agency_profile_revoke_member` | `workspaces:write` | write | Removes a staff member from the agency: revokes their membership, all their client assignments, their accepted invites and every API key issued to them through the… |
| `agency_profile_issue_key` | `workspaces:write` | write | Creates a new API key for yourself in this agency, limited to the requested scopes, and returns the secret once. |
| `agency_offer_save` | `workspaces:write` | write | Creates a new offer draft, or replaces an existing draft when offerId and its current revision are given. |
| `agency_offer_preview` | `workspaces:write` | read | Builds the publishable manifest and sales kit for an offer draft and returns its fingerprint and revision for publishing. |
| `agency_offer_publish` | `workspaces:write` | write | Publishes the previewed offer as a new immutable version and returns its enrollment link. |
| `agency_offer_archive` | `workspaces:write` | write | Archives an offer so it can no longer be published or used for new enrollments. |
| `agency_enrollment_start_self_service` | `workspaces:write` | write | Starts a business owner's own enrollment in a published agency offer, using the business name and intake facts. |
| `agency_enrollment_finish_self_service` | `workspaces:write` | write | Completes a self-service enrollment after the owner has approved the current intake: creates the client business and queues its package installations, which later… |
| `agency_enrollment_owner_save` | `workspaces:write` | write | Lets the client owner replace the intake facts on their own enrollment link. |
| `agency_enrollment_create` | `workspaces:write` | write | Creates an enrollment session for 1-50 existing or new clients against a published offer version and returns one owner approval link per new client. |
| `agency_enrollment_save` | `workspaces:write` | write | Replaces the client entries of an uncommitted enrollment session. |
| `agency_enrollment_preview` | `workspaces:write` | write | Checks every client in the batch for missing facts, owner approval and payer conflicts, and returns what enrolling would install, with the fingerprint and approval… |
| `agency_enrollment_enroll` | `workspaces:write` | write | Commits the previewed batch: creates new client businesses, records owner approvals and queues package installations for every ready client; installations later… |
| `agency_enrollment_claim_owner` | `workspaces:write` | write | Links the signed-in client owner to their enrollment link using its token. |
| `agency_enrollment_approve_owner` | `workspaces:write` | write | Records the client owner's approval of the exact offer and intake facts on their enrollment link. |
| `agency_enrollment_rotate_owner_link` | `workspaces:write` | write | Issues a new owner link for a client in the batch and invalidates the old one, clearing any earlier claim and approval. |
| `agency_enrollment_revoke` | `workspaces:write` | write | Revokes an enrollment session and all of its owner links so nothing more can be approved or enrolled from it. |
| `agency_installation_preview_route_receipt` | `workspaces:write` | read | Returns the evidence that a real call reached the client's voice line and produced a delivered lead notification, with a fingerprint for acknowledgement. |
| `agency_installation_approve_route_receipt` | `workspaces:write` | write | Records the client owner acknowledging the route test receipt they reviewed. |
| `agency_installation_preview_handoff` | `workspaces:write` | read | Returns the staff handoff for an installation with a fingerprint for approval. |
| `agency_installation_approve_handoff` | `workspaces:write` | write | Records the client owner approving the exact staff handoff they reviewed. |
| `agency_installation_resolve_update` | `workspaces:write` | write | Chooses, for each conflicting setting in a proposed package update, whether to keep the client's current value or use the package value, and saves the resolved update. |
| `agency_installation_run_scenarios` | `workspaces:write` | write | Run approved verification scenarios for an existing client installation at its expected revision using voice agent compute under existing entitlement. |
| `agency_installation_owner_preview` | `workspaces:write` | read | Shows the client owner the exact intake facts and voice script prepared for their business, with the hashes needed to approve each. |
| `agency_installation_approve` | `workspaces:write` | write | Records the client owner approving either the intake facts or the voice script they reviewed. |
| `agency_installation_pause` | `workspaces:write` | write | Pauses an installation so its package setup and scheduled package work stop. |
| `agency_installation_retry` | `workspaces:write` | write | Re-queues an installation so setup runs again, clearing its last error; setup configures the client's voice agent. |
| `agency_installation_export` | `workspaces:write` | read | Returns the installation release, intake facts, approved script, staff sheet and checks for handoff or records. |
| `agency_installation_preview_offboard` | `workspaces:write` | read | Shows what offboarding would stop and what it keeps (phone number, sender, connections, billing plan and history), with a fingerprint for approval. |
| `agency_installation_offboard` | `workspaces:write` | write | Starts offboarding: stops the package's jobs, revokes its future automation authority and turns off its scheduled reports. |
| `agency_installation_preview_update` | `workspaces:write` | write | Prepares a proposed update to a newer published offer version, or a rollback to an earlier installation revision, and lists any conflicts with client changes. |
| `agency_installation_approve_update` | `workspaces:write` | write | Records the client owner approving the updated script of a proposed update. |
| `agency_installation_apply_update` | `workspaces:write` | write | Applies an approved update and re-queues setup, which replaces the client's live voice agent configuration. |
| `agency_installation_opt_into_canary` | `workspaces:write` | write | Marks the client's installation as a canary, so it can receive package updates before other clients of the same agency. |
| `agency_report_generate` | `workspaces:write` | write | Generate and save an activity report snapshot for an existing client installation at its expected revision. |
| `agency_care_preview_review` | `workspaces:write` | read | Shows the exact review-request text, sender number and recipients for customers with a completed service, with a fingerprint for approval. |
| `agency_care_prepare_review` | `workspaces:write` | write | Saves the approved review-request texts as a draft campaign and reserves the listed customers. |
| `agency_care_launch_review` | `workspaces:write` | write | Launches the approved review-request campaign, queuing text messages to the listed customers from the business number. |
| `agency_support_measure` | `workspaces:write` | write | Records time spent or money for one client (setup, support, fulfillment, provider cost or retail receipt) with a note. |
| `agency_support_complete_exercise` | `workspaces:write` | write | Save completion evidence for a named operational exercise on an existing client installation. |
| `agency_clients_set_client_alerts` | `workspaces:write` | write | Changes one client's lead alerts: every lead or qualified leads only, whether the client gets KaiCalls product updates, and which emails and phones get the alerts. |
| `agency_clients_set_client_profile` | `workspaces:write` | write | Sets who your clients should contact about their line and one or two sentences on how you work with them. |
| `agency_clients_set_activity_alerts` | `workspaces:write` | write | Chooses which client activity you hear about (qualified leads, a caller texted one of a client's links, a client needing attention) and where those alerts go. |
| `get_agency_workspace` | `workspaces:read` | read | Read assigned installations, grouped support incidents, accepted billing evidence (also billing:read), your clients (line, last 7 days of calls and qualified leads,… |

</details>

## Where else you'll find KaiCalls

| | |
|---|---|
| ChatGPT | [KaiCalls in the ChatGPT app directory](https://chatgpt.com/plugins/plugin_asdk_app_6a39991eaf2c8191b140983518666545) |
| Hermes Agent | [Plugin catalog](https://hermesagent.com/marketplace/kaicalls) · package in [`integrations/hermes`](integrations/hermes) |
| Gemini CLI | [Extensions gallery](https://geminicli.com/extensions/?name=KaiCallskaicalls-mcp) |
| Official MCP Registry | [`com.kaicalls/kaicalls`](https://registry.modelcontextprotocol.io/v0/servers?search=com.kaicalls/kaicalls) |
| Glama | [glama.ai/mcp/servers/KaiCalls/kaicalls-mcp](https://glama.ai/mcp/servers/KaiCalls/kaicalls-mcp) |
| PulseMCP | [pulsemcp.com/servers/kaicalls](https://www.pulsemcp.com/servers/kaicalls) |
| mcpservers.org | [mcpservers.org/servers/cgallic/kaicalls-mcp](https://mcpservers.org/servers/cgallic/kaicalls-mcp) |
| A2A Registry | [KaiCallsAgent](https://a2aregistry.org/agents/66b6ae88-5803-47a3-9b37-fe82e2108bad/) |
| OpenClaw | [`@kaicalls/kaicalls`](https://www.npmjs.com/package/@kaicalls/kaicalls) on npm · source in [`integrations/openclaw`](integrations/openclaw) |

**Related:** [call-trust-kit](https://github.com/KaiCalls/call-trust-kit) (consent, disclosure and quiet-hours rules for any phone agent) · [n8n-nodes-kaicalls](https://github.com/KaiCalls/n8n-nodes-kaicalls) · [WordPress plugin](https://wordpress.org/plugins/kaicalls-ai-intake/)

## What's in this repo

KaiCalls runs the server. This repo is its public definition: the tool inventory, the registry and directory manifests, the client packages, the stdio bridge and the docs.

```
mcp.json, server-card.json   tool inventory snapshots
server.json                  MCP Registry manifest
gemini-extension.json        Gemini CLI extension
integrations/                Hermes and OpenClaw packages
stdio-proxy.mjs, Dockerfile  stdio bridge to the hosted server
docs/, examples/, skills/    guides, reusable call tasks, agent skills
```

Found a tool description that misleads a model, or a client that won't connect? [Open an issue](https://github.com/KaiCalls/kaicalls-mcp/issues). It gets read.

<div align="center">

<br>

### If Kai picked up a phone for you, star the repo ⭐

It's how other agent builders find it.

<br>

[kaicalls.com](https://www.kaicalls.com?utm_source=github&utm_medium=readme) · [AI connectors guide](https://www.kaicalls.com/docs/api/connectors?utm_source=github&utm_medium=readme) · [MIT License](LICENSE)

</div>
