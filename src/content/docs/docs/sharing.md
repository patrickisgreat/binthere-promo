---
title: Household sharing
description: Share your inventory with partners, roommates, or family.
---

A household is a shared inventory &mdash; everyone in it sees the same zones, bins, and items in real time.

## Creating a household

The first time you sign in, binthere creates a household for you automatically and makes you the owner.

## Inviting people

Go to **Settings &rarr; Household &rarr; Invite member**. You have two options:

- **Invite by email** &mdash; sends them an email with a one-click join link
- **Share an invite link** &mdash; copy and send via iMessage, Signal, whatever

The invitee installs binthere, signs in, and taps the link to join.

## Permission levels

When you invite someone, pick their role:

- **Owner** &mdash; can add/remove members, delete the household, full CRUD on everything
- **Editor** &mdash; can add, edit, move, check in/out, but can't remove members
- **Viewer** &mdash; read-only; can search and see contents, but not change anything

You can change roles any time from **Settings &rarr; Household &rarr; Members**.

## Real-time sync

Changes from any member show up on everyone else's device within seconds &mdash; powered by Supabase Realtime. This includes:

- New bins / items / zones
- Check-ins and check-outs
- Photo uploads
- Moves and deletions

## Leaving a household

A member can leave by tapping **Settings &rarr; Household &rarr; Leave**. Their access is revoked immediately but nothing they added is deleted &mdash; the household's data belongs to the household, not the individual.

## Multiple households

Right now, each user belongs to one household at a time. We're tracking multi-household support as a feature request &mdash; [vote on it](/feedback/).
