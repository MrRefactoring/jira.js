---
layout: home
title: jira.js — Jira REST API client for Node.js and TypeScript
hero:
  name: jira.js
  text: Jira REST API client
  tagline: The type-safe client for Jira Cloud and self-hosted Jira uses ESM in Node.js and browsers. It validates each response.
  image:
    src: /logo.svg
    alt: jira.js
  actions:
    - theme: brand
      text: Get Started
      link: /guide/getting-started
    - theme: alt
      text: API Reference
      link: /api/
    - theme: alt
      text: GitHub
      link: https://github.com/MrRefactoring/jira.js
features:
  - icon: 🧩
    title: Cloud and Data Center
    details: One package has clients for almost all Jira Cloud and Data Center endpoints. It includes the platform, Agile, Service Management, and Assets APIs.
  - icon: 🔒
    title: TypeScript types
    details: The package contains types for each endpoint, parameter, and model. The “go to definition” command opens the source files.
  - icon: 🛡️
    title: Runtime validation
    details: The client validates each response against a schema. By default, it gives one warning for each schema mismatch per field. The client returns the response.
  - icon: 🌳
    title: Tree shaking
    details: Import only the flat functions that you need. The bundler can remove the other functions from the bundle.
  - icon: 🔑
    title: OAuth 2.0
    details: Use an email address and API token, a bearer token, or OAuth 2.0 (3LO). With 3LO, the client refreshes tokens, retries a request one time after a 401, and gets the cloud ID. Concurrent refresh operations use one request.
  - icon: 🌍
    title: Node.js and browsers
    details: One ESM build runs in Node.js 22 or a higher version and in browsers. The package has one runtime dependency.
---
