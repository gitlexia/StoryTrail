
# StoryTrail

### 🌐 [View Live Application](https://story-trail-adventure.vercel.app/)

**A screen-free storytelling experience for curious kids — and the people who care for them.**

StoryTrail is a full-stack audio storytelling application designed to make it easier for families to discover and listen to imaginative, age-appropriate stories. It brings together a browsable story catalogue, child listener profiles, audio playback, AI-generated narration, and subscription-based access in a responsive web experience.

## Features

- **Story Discovery:** Browse a curated catalogue of stories spanning bedtime, adventure, music, and learning, with descriptions and suggested age ranges.
- **Family Accounts:** Sign up or log in using email/password or Google OAuth through Supabase Authentication.
- **Listener Profiles:** Create and manage child profiles with age bands, avatars, and interests.
- **Audio Playback:** Listen to story previews and full recordings using a custom audio player with playback controls, seeking, progress tracking, and error handling.
- **AI-Generated Narration:** Generate narrated audio using ElevenLabs' text-to-speech API.
- **Subscription Management:** Upgrade through Stripe Checkout and manage subscriptions through Stripe's billing portal.
- **Secure Audio Access:** Authenticate users and verify subscription entitlements before granting access to premium recordings.

## Technology Stack

| Layer | Technologies |
| --- | --- |
| Frontend | React 19, Next.js 15, TypeScript, CSS Modules |
| Backend | Next.js API Routes, Server Actions, Node.js |
| Database | PostgreSQL via Supabase |
| Authentication | Supabase Auth, Google OAuth |
| Audio Generation | ElevenLabs Text-to-Speech API |
| Audio Storage | Supabase Storage |
| Payments | Stripe Checkout, Stripe Subscriptions |
| Deployment | Vercel |

## System Architecture

StoryTrail separates audio generation from user playback. Narrations are generated ahead of time using Node.js scripts and the ElevenLabs API, then stored for authenticated delivery.

### Audio Generation Pipeline

```text
Story Narration Text
        |
        v
Node.js Generation Scripts
        |
        v
ElevenLabs Text-to-Speech API
        |
        v
Generated MP3 Audio
        |
        v
Supabase Storage
```

### Application Architecture

```text
React / Next.js Frontend
        |
        v
Next.js Server-Side API Routes
        |
        +----> Supabase Authentication
        |
        +----> PostgreSQL Database
        |
        +----> Stripe Subscription Verification
        |
        v
Authenticated Audio Access
        |
        v
Time-Limited Supabase Signed URL
        |
        v
Browser Audio Player
```

## Engineering Highlights

### 1. Full-Stack Application Development

Designed and developed the application using Next.js, React, and TypeScript, implementing both client-side functionality and server-side operations.

Key responsibilities included:

- Designing responsive, reusable UI components.
- Implementing application routing and navigation.
- Integrating backend services through server-side API handlers.
- Managing authentication and user-specific application data.
- Deploying and maintaining the application through Vercel.

### 2. AI-Powered Audio Generation

Developed Node.js scripts integrating the ElevenLabs text-to-speech API to generate narrated story recordings.

The generation pipeline:

- Reads story narration text.
- Sends authenticated HTTP POST requests to ElevenLabs.
- Processes the returned audio data.
- Writes generated MP3 files to the local filesystem.
- Supports subsequent uploading to Supabase Storage.

Audio generation is performed ahead of playback rather than through real-time speech synthesis.

### 3. Secure Audio Delivery

Implemented server-side controls for accessing premium story recordings.

The audio API route:

- Authenticates the requesting user.
- Verifies whether the requested story requires premium access.
- Checks subscription entitlements where necessary.
- Generates temporary signed URLs for private recordings.
- Prevents unauthorised access to subscription-protected audio.

Premium recordings are stored in private Supabase Storage rather than being exposed through publicly accessible URLs.

### 4. Subscription and Payment Integration

Integrated Stripe to support subscription-based access to premium stories.

Implemented:

- Stripe Checkout for initiating subscriptions.
- Server-side subscription verification.
- Stripe customer association with application accounts.
- Subscription-aware access to protected content.
- Customer billing management through Stripe's portal.

### 5. Database Design and Authentication

Used Supabase and PostgreSQL for persistent application data, with Supabase Auth handling authentication.

Implemented:

- User authentication using email/password and Google OAuth.
- Child listener profiles.
- Database-backed user data.
- Row-level security policies.
- SQL database migrations.
- Server-side access controls for protected resources.

### 6. Audio Player and User Experience

Developed a custom React audio player designed around straightforward, accessible listening.

Features include:

- Play and pause controls.
- Playback progress tracking.
- Audio seeking.
- Loading and error states.
- Handling of expiring signed audio URLs.
- Responsive layouts across desktop and mobile devices.

## Repository Structure

```text
app/
  api/
    stories/
      [slug]/
        audio/           # Authenticated audio endpoint

  account/               # Account and listener profiles
  auth/                  # Authentication and OAuth
  membership/            # Subscription management
  stories/               # Story catalogue and playback

components/              # Reusable React components

lib/
  supabase/              # Supabase clients and configuration
  catalogue.ts           # Story catalogue data
  plus.ts                # Stripe and subscription helpers

scripts/                 # ElevenLabs generation and audio upload

narration/               # Story narration text

supabase/
  migrations/            # PostgreSQL schema migrations

public/
  story-covers/          # Story artwork
```

## Getting Started

### Prerequisites

- Node.js compatible with Next.js 15
- pnpm
- Supabase project
- Stripe account for subscription functionality
- ElevenLabs API key for narration generation

### Installation

Clone the repository:

```bash
git clone https://github.com/gitlexia/StoryTrail.git
cd StoryTrail
```

Install dependencies:

```bash
pnpm install
```

### Environment Configuration

Create a `.env.local` file in the project root.

```dotenv
NEXT_PUBLIC_SUPABASE_URL=your-supabase-project-url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-supabase-publishable-key
SUPABASE_SECRET_KEY=your-supabase-server-key

NEXT_PUBLIC_SITE_URL=http://localhost:3000

STRIPE_SECRET_KEY=your-stripe-secret-key
STRIPE_PRICE_ID=your-stripe-subscription-price-id

ELEVENLABS_API_KEY=your-elevenlabs-api-key
ELEVENLABS_VOICE_ID=your-voice-id
ELEVENLABS_CLOUDBERRY_VOICE_ID=your-cloudberry-voice-id
ELEVENLABS_DINOSAUR_VOICE_ID=your-dinosaur-voice-id

STORYTRAIL_BILLING_PORTAL=true
```

**Security:** Keep API keys and server-side credentials private. Never commit `.env.local` or expose secret keys in frontend code.

### Database Setup

1. Create a Supabase project.
2. Apply the SQL migrations in `supabase/migrations/`.
3. Configure Supabase Authentication and OAuth redirect URLs.
4. Configure the required Supabase Storage buckets.
5. Upload story recordings to the appropriate storage locations.

### Run Locally

Start the development server:

```bash
pnpm dev
```

Open:

http://localhost:3000

### Production Build

```bash
pnpm build
pnpm start
```

### Linting

```bash
pnpm lint
```

## Generating AI Narration

StoryTrail includes standalone Node.js scripts for generating story narration using ElevenLabs.

For example:

```bash
node --env-file=.env.local scripts/generate-tiny-orchestra-full.mjs
```

The script:

1. Loads the story narration.
2. Sends the text to ElevenLabs.
3. Receives generated MP3 audio.
4. Saves the audio in the local `generated-audio/` directory.

Generated recordings can then be uploaded to Supabase Storage for delivery through the application.

The repository also includes an audio upload script:

```text
scripts/upload-storytrail-audio.mjs
```

The upload script expects a particular directory structure, so its file paths should be checked before execution.

## Technical Challenges and Design Decisions

### Integrating Multiple External Services

One of the central engineering challenges was coordinating authentication, payments, database operations, audio generation, and storage within a single application.

Keeping these concerns separated made the system easier to develop and maintain.

### Balancing Accessibility and Content Protection

The application needed to make listening straightforward for families while protecting premium recordings.

This was addressed through server-side subscription verification and temporary signed storage URLs rather than exposing permanent audio links.

### Designing for Reliability

External services introduce additional failure points, including API errors, expired authentication sessions, unavailable recordings, and subscription-related access issues.

The application incorporates access checks and playback error handling to provide more predictable behaviour when these situations occur.

### Connecting Audio Technology and Software Engineering

StoryTrail combines my background in audio production with my experience in full-stack software engineering.

The project explores how AI-assisted audio generation, backend systems, and thoughtful interface design can come together to create a cohesive listening experience.

## Future Improvements

Potential areas for continued development include:

- More personalised story recommendations based on listener interests.
- Expanded story and narration catalogue.
- Improved automated testing across authentication and subscription workflows.
- Enhanced monitoring of API errors and playback performance.
- Additional accessibility improvements.
- More advanced audio playback and listening features.

## Live Application

**[Explore StoryTrail](https://story-trail-adventure.vercel.app/)**

---

**Built by [Alexia Riner](https://alexiariner.com)**
