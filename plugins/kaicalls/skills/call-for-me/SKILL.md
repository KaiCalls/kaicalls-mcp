---
name: call-for-me
description: Have Kai phone a business for the user and bring the answer back. Use when the user asks Claude to call, phone or ring a business (order food, book or move an appointment, ask a price, check stock or hours, cancel something, find a plumber), to wait on hold for them, or to get a real person on the line.
---

# Kai calls a business for you

Kai places the call on the KaiCalls MCP server. You write the brief, Kai does the talking, you follow the call live and report the result. No phone account, voice key or Docker setup: the first KaiCalls tool call opens a browser sign-in, and a new user creates the account there.

## 1. Write the brief

Collect, in one message, only what is missing:

- **Who:** the business and its main phone number. If the user gave a name and place but no number, look the number up yourself and say which one you found.
- **Goal:** what a good result is ("large pepperoni for pickup at 7", "a slot Tuesday or Wednesday morning", "today's price for a 40-gallon water heater swap").
- **Limits:** what Kai may agree to and what it must refuse (a price ceiling, "don't approve any repair", "pickup only").
- **Private:** what Kai must not share.

Never put card numbers, security codes, passwords, PINs or Social Security digits in the brief. If the business needs a payment, Kai asks the user to take over.

## 2. Place the call

Call `make_call` with:

- `to`: the number in E.164 (`+15125550123`)
- `context`: the brief, written as plain instructions: goal, limits, private items, and every detail the business will ask for (name for the order, pickup time, address)
- `idempotency_key`: a fresh key for this request, so a retry never dials twice
- `hold_for_me: true` instead, when the user wants Kai to wait on hold and connect them once a person answers (airlines, insurers, pharmacies, utilities). Kai rings the user's saved phone; if none is saved the answer says how to add one.
- `connect_me: true` when the business answers on a cell phone, so the user does the talking.

If `make_call` answers that the account needs a step first (a free call used up, a phone number to save, a plan), tell the user that one step and stop.

## 3. Follow the call live

While the call runs, call `check_call_status` with the `call_id` about every 15 seconds:

- Read `live_transcript` and give the user a one-line update when something changes ("They're checking the oven schedule").
- If `pending_question` is set, the business asked something Kai doesn't know. Ask the user, then send the answer with `answer_call_question`.
- If the user adds a detail or changes their mind mid-call, pass it with `send_call_note` (one or two sentences). Kai uses it on its next turn.
- If the user wants to talk themselves, call `join_call` with `mode: "take_over"`.

## 4. Report back

When the status shows the call ended, give the user the result first, in one or two sentences: what was agreed, the price, the time, the confirmation name or number. Then anything still open. Use `get_transcript` if the user wants the full call.

## Rules

- Kai says on the call that it is calling on the user's behalf, answers honestly if asked whether it is an AI, and announces recording where the law requires it. Don't ask it to hide either.
- Only call a business the user asked you to call. Never call emergency numbers.
- One call per request. If it fails, say why and ask before trying again.
