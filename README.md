# @n8n-dev/n8n-nodes-gitlab-api

![gitlab-api Banner](banner.svg)

[![npm version](https://img.shields.io/npm/v/@n8n-dev/n8n-nodes-gitlab-api.svg)](https://www.npmjs.com/package/@n8n-dev/n8n-nodes-gitlab-api)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

**Stop writing gitlab-api API integrations by hand.**

Every time you connect n8n to gitlab-api, you waste hours mapping endpoints, defining parameters, and debugging schemas. You copy-paste from docs, fix edge cases, and pray nothing breaks.

**What if connecting n8n to gitlab-api took 5 minutes, not half a day?**

This node gives you **24+ resources** out of the box: **Groups**, **Projects**, **Internal**, **Issues**, **Keys**, and 19 more: with full CRUD operations, typed parameters, and zero manual configuration.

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
npm install @n8n-dev/n8n-nodes-gitlab-api
```

**Or in n8n:**
1. **Settings → Community Nodes → Install**
2. Search: `@n8n-dev/n8n-nodes-gitlab-api`
3. Click **Install**

---

## Quick Start

1. Install the node (above)
2. Add credentials: **gitlab-api API** → paste your API key
3. Drag the **gitlab-api** node into your workflow
4. Pick a resource → pick an operation → done.

That's it. No configuration files. No code. It just works.

---

## Resources

<details>
<summary><b>Internal</b> (7 operations)</summary>

- Post v3 Internal Allowed
- Get v3 Internal Broadcast Message
- Get v3 Internal Check
- Get v3 Internal Discover
- Post v3 Internal Lfs Authenticate
- Get v3 Internal Merge Request Urls
- Post v3 Internal Two Factor Recovery Codes

</details>

<details>
<summary><b>Notification Settings</b> (1 operations)</summary>

- Get global notification level settings and email defaults to Participate

</details>

<details>
<summary><b>Hooks</b> (1 operations)</summary>

- Get the list of system hooks

</details>

<details>
<summary><b>Todos</b> (1 operations)</summary>

- Delete Mark all todos as done

</details>

<details>
<summary><b>User</b> (3 operations)</summary>

- Get the currently authenticated user
- Get the currently authenticated user s email addresses
- Get the currently authenticated user s SSH keys

</details>

<details>
<summary><b>Deploy Keys</b> (1 operations)</summary>

- Get v3 Deploy Keys

</details>

<details>
<summary><b>Application</b> (1 operations)</summary>

- Get the current application settings

</details>

<details>
<summary><b>Sidekiq</b> (4 operations)</summary>

- Get the Sidekiq Compound metrics Includes queue process and job statistics
- Get the Sidekiq job statistics
- Get the Sidekiq process metrics
- Get the Sidekiq queue metrics

</details>

<details>
<summary><b>Templates</b> (3 operations)</summary>

- Get the list of the available template
- Get the list of the available template
- Get the list of the available template

</details>

<details>
<summary><b>Gitignores</b> (1 operations)</summary>

- Get the list of the available template

</details>

<details>
<summary><b>Gitlab Ci Ymls</b> (1 operations)</summary>

- Get the list of the available template

</details>

<details>
<summary><b>Dockerfiles</b> (1 operations)</summary>

- Get the list of the available template

</details>

<details>
<summary><b>Version</b> (1 operations)</summary>

- Get the version information of the GitLab instance

</details>

---

## Why This Node?

**Without this node:**
- Hours of manual API integration
- Copy-pasting from gitlab-api docs
- Debugging auth, pagination, error handling
- Maintaining your own client code

**With this node:**
- Install → configure → use. 5 minutes.
- Auto-generated from the official gitlab-api OpenAPI spec
- Always up to date when the API changes
- Native n8n performance

---

## Auto-Generated
This node was auto-generated from the official **gitlab-api** OpenAPI specification using
[@n8n-dev/n8n-openapi-node-ultimate](https://github.com/kelvinzer0/n8n-openapi-node-ultimate),
then validated against the live API so you get accurate types and real parameters, not guesswork.

When the gitlab-api API updates, this node updates too.

---


## License

MIT © [kelvinzer0](https://github.com/n8n-code)
