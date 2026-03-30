# AutoEdit AI Pro

## Current State
New project, no existing application files.

## Requested Changes (Diff)

### Add
- Marketing landing page with hero, features, pricing, testimonials, CTA
- User authentication (login/signup) with authorization component
- Main dashboard: video project list, recent edits, usage stats
- Video upload flow: drag-and-drop uploader with blob-storage
- AI editing workflow UI: multi-stage progress pipeline (Upload → Analyze → Edit → Render → Download)
- AI features panel: subtitles, voice, music, effects, templates, viral optimization
- Project detail page: preview player, AI results, download options
- Thumbnail generator page
- Admin dashboard: user management, revenue stats, processing queue, feature toggles
- Subscription/pricing page: Free, Pro, Business tiers with Stripe
- Settings page: profile, notifications, API keys
- Referral system UI

### Modify
N/A - new project

### Remove
N/A - new project

## Implementation Plan
1. Backend: user projects, video processing jobs, subscription plans, admin stats, referral codes
2. Select components: authorization, blob-storage, stripe, http-outcalls
3. Frontend: landing page, auth flows, dashboard, upload, AI pipeline UI, admin panel, pricing
4. Wire blob-storage for video uploads, authorization for auth, stripe for subscriptions
