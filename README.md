# @n8n-dev/n8n-nodes-amazonaws-workspaces

![amazonaws-workspaces Banner](banner.svg)

[![npm version](https://img.shields.io/npm/v/@n8n-dev/n8n-nodes-amazonaws-workspaces.svg)](https://www.npmjs.com/package/@n8n-dev/n8n-nodes-amazonaws-workspaces)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

**Stop writing amazonaws-workspaces API integrations by hand.**

Every time you connect n8n to amazonaws-workspaces, you waste hours mapping endpoints, defining parameters, and debugging schemas. You copy-paste from docs, fix edge cases, and pray nothing breaks.

**What if connecting n8n to amazonaws-workspaces took 5 minutes, not half a day?**

This node gives you **1+ resources** out of the box: **Default**: with full CRUD operations, typed parameters, and zero manual configuration.

---

## What You Get

- **Zero boilerplate**: Resources, operations, and fields are pre-configured and ready to use
- **Full CRUD**: Create, read, update, and delete support where the API allows it
- **Typed parameters**: No more guessing field types
- **Built-in auth**: API key authentication, ready to go
- **Declarative**: Native n8n performance, no custom execute() overhead

---

## Install

```bash
npm install @n8n-dev/n8n-nodes-amazonaws-workspaces
```

**Or in n8n:**
1. **Settings → Community Nodes → Install**
2. Search: `@n8n-dev/n8n-nodes-amazonaws-workspaces`
3. Click **Install**

---

## Quick Start

1. Install the node (above)
2. Add credentials: **amazonaws-workspaces API** → paste your API key
3. Drag the **amazonaws-workspaces** node into your workflow
4. Pick a resource → pick an operation → done.

That's it. No configuration files. No code. It just works.

---

## Resources

<details>
<summary><b>Default</b> (65 operations)</summary>

- Post Associate Connection Alias
- Post Associate Ip Groups
- Post Authorize Ip Rules
- Post Copy Workspace Image
- Post Create Connect Client Add In
- Post Create Connection Alias
- Post Create Ip Group
- Post Create Standby Workspaces
- Post Create Tags
- Post Create Updated Workspace Image
- Post Create Workspace Bundle
- Post Create Workspace Image
- Post Create Workspaces
- Post Delete Client Branding
- Post Delete Connect Client Add In
- Post Delete Connection Alias
- Post Delete Ip Group
- Post Delete Tags
- Post Delete Workspace Bundle
- Post Delete Workspace Image
- Post Deregister Workspace Directory
- Post Describe Account
- Post Describe Account Modifications
- Post Describe Client Branding
- Post Describe Client Properties
- Post Describe Connect Client Add Ins
- Post Describe Connection Alias Permissions
- Post Describe Connection Aliases
- Post Describe Ip Groups
- Post Describe Tags
- Post Describe Workspace Bundles
- Post Describe Workspace Directories
- Post Describe Workspace Image Permissions
- Post Describe Workspace Images
- Post Describe Workspace Snapshots
- Post Describe Workspaces
- Post Describe Workspaces Connection Status
- Post Disassociate Connection Alias
- Post Disassociate Ip Groups
- Post Import Client Branding
- Post Import Workspace Image
- Post List Available Management Cidr Ranges
- Post Migrate Workspace
- Post Modify Account
- Post Modify Certificate Based Auth Properties
- Post Modify Client Properties
- Post Modify Saml Properties
- Post Modify Selfservice Permissions
- Post Modify Workspace Access Properties
- Post Modify Workspace Creation Properties
- Post Modify Workspace Properties
- Post Modify Workspace State
- Post Reboot Workspaces
- Post Rebuild Workspaces
- Post Register Workspace Directory
- Post Restore Workspace
- Post Revoke Ip Rules
- Post Start Workspaces
- Post Stop Workspaces
- Post Terminate Workspaces
- Post Update Connect Client Add In
- Post Update Connection Alias Permission
- Post Update Rules Of Ip Group
- Post Update Workspace Bundle
- Post Update Workspace Image Permission

</details>

---

## Why This Node?

**Without this node:**
- Hours of manual API integration
- Copy-pasting from amazonaws-workspaces docs
- Debugging auth, pagination, error handling
- Maintaining your own client code

**With this node:**
- Install → configure → use. 5 minutes.
- Auto-generated from the official amazonaws-workspaces OpenAPI spec
- Always up to date when the API changes
- Native n8n performance

---

## Auto-Generated
This node was auto-generated from the official **amazonaws-workspaces** OpenAPI specification using
[@n8n-dev/n8n-openapi-node-ultimate](https://github.com/kelvinzer0/n8n-openapi-node-ultimate),
then validated against the live API so you get accurate types and real parameters, not guesswork.

When the amazonaws-workspaces API updates, this node updates too.

---

## Support This Project

If this node saved you hours of work, consider supporting continued development, new APIs, better error handling, and faster updates.

[![Keep It Moving.](https://crypto-donate.insidexofficial.workers.dev/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0/badge)](https://n8n-code.github.io/membership/#/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0)

---

## License

MIT © [kelvinzer0](https://github.com/n8n-code)
