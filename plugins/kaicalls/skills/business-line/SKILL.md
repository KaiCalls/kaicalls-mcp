---
name: business-line
description: Put Kai on a phone number for a business. Use when the user asks to put AI on a phone number, set up a business phone line, get a number that answers calls, or have Kai answer their calls.
---

# Put Kai on a business phone number

One tool does the whole setup: `set_up_business` on the KaiCalls MCP server. It saves the business, reads its website, and returns the line's state. It never buys a number itself, so running it again is always safe and never buys a second one.

## Steps

1. Ask once, in one message, for what you don't already know:
   - the business's real name
   - its website (Kai reads it to learn the business)
   - the owner's mobile number (Kai rings it first and texts it after every call)
2. Call `set_up_business` with `business_name`, `website` and `owner_phone`. The first KaiCalls tool call opens a browser sign-in; a new user creates the account there.
3. Read `line.status` in the result:
   - `live`: tell the user the number in `line.phone_number` and ask them to call it to hear Kai answer. Done.
   - `needs_payment`: give the user `line.checkout_url`. The owner pays there. When they say it's done, call `set_up_business` again with the same arguments.
   - `connecting`: payment went through and the number is being wired. Wait about a minute and call `set_up_business` again. Try up to three times.
   - `needs_owner`: call `get_setup_checklist` and tell the user the one step it names.

## Rules

- Don't call `buy_number`, `search_available_numbers` or `create_checkout` for the first line. `set_up_business` handles it.
- Kai is the business's secretary. Don't call it a bot or a receptionist when you talk to the user.
- To change what Kai says later, use `update_agent_config`. To see who called, use `get_inbox`.
