# SKILL.md
---
name: Vercel Deploy
description: Deploy the current Next.js project to Vercel using the Vercel CLI.
---

## Overview
This skill allows the agent to execute `vercel` to deploy the project and retrieve the preview URL.

## Prerequisites
- Vercel CLI installed globally (`npm i -g vercel`).
- User logged in to Vercel (`vercel login`).

## Steps
1. Run `vercel --prod` (or without `--prod` for preview).
2. Prompt the user for any required environment variables.
3. Capture and return the deployment URL.

## Usage
```bash
vercel-deploy
```
The agent can invoke this skill to publish the app and obtain the live URL.
