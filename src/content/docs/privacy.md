---
title: Privacy policy
description: What data binthere collects, how it's used, and your rights.
---

**Last updated: April 17, 2026**

binthere ("we", "our", or "the app") is a personal inventory management app. This privacy policy explains what data we collect, how we use it, and your rights.

## What we collect

### Account information

- **Email address** &mdash; used for authentication when you sign up with email
- **Display name** &mdash; the name you choose when creating or joining a household

When you sign in with Apple or Google, we receive only the information you authorize (typically email). We never see your Apple ID or Google password.

### Inventory data

- Bin names, codes, descriptions, and locations
- Item names, descriptions, tags, notes, and valuations
- Photos of items and bin contents (stored locally on your device and optionally synced to our cloud)
- Checkout records (who has what, and when)
- Zone / room organization data

### Device permissions

- **Camera** &mdash; to scan QR codes and photograph items
- **NFC** &mdash; to read and write NFC tags on bins
- **HomeKit** &mdash; to import room names as zones (read-only, one-time)
- **Notifications** &mdash; to send checkout reminders

We only access these when you explicitly grant permission. You can revoke access any time in iOS Settings &rarr; binthere.

## How we use your data

- To provide the app's core functionality: organizing, tracking, and finding your stuff
- To sync data across your devices
- To share inventory data with members of your household
- To send checkout reminder notifications

We do **not**:

- Sell your data to third parties
- Use your data for advertising
- Track your location
- Share your data outside your household

## AI features

When you use AI-powered item detection or value estimation, photos and item descriptions are sent to the Claude API (by Anthropic) for analysis. Anthropic does not train on API data. Photos are sent only when you explicitly trigger the AI feature &mdash; never automatically. See [Anthropic's privacy policy](https://www.anthropic.com/privacy) for their side of it.

## Data storage

- **Local storage**: all data is stored on your device using SwiftData
- **Cloud sync**: when signed in, data is synced via Supabase (hosted on AWS). Data is encrypted in transit (TLS) and at rest.
- **Photos**: stored locally in the app's documents directory and optionally synced to Supabase Storage.

## Data retention

Your data is retained as long as you have an active account. You can delete your account and all associated data at any time from **Settings &rarr; Account &rarr; Delete Account**. Deletion removes your auth record, household memberships, and all owned data. Deleted data may persist in encrypted backups for up to 30 days before being purged.

## Your rights

- **Access** &mdash; view all your data within the app
- **Export** &mdash; download your inventory as PDF or CSV from the Reports screen
- **Deletion** &mdash; delete your account and all data from Settings
- **Portability** &mdash; CSV export gives you a machine-readable copy of everything

If you're in the EU/UK and need a formal data request (GDPR subject access or erasure), email us.

## Children's privacy

binthere is not intended for children under 13. We don't knowingly collect data from children.

## Changes to this policy

We may update this policy from time to time. Updates will be posted here with a revised date.

## Contact

Questions about this policy: [patrickisgreat@gmail.com](mailto:patrickisgreat@gmail.com?subject=binthere%20privacy).

---

*binthere is developed by Patrick Bennett.*
