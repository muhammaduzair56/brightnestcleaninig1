# Spec: WhatsApp Quote Booking Flow

## Objective
Update the existing BrightNest booking journey—without changing its visual identity—so customers complete a cleaning enquiry form, review it, and then open WhatsApp with a pre-filled quote request addressed to BrightNest at +44 7859 293986.

## Tech Stack
Existing React 19, TypeScript, Vite, Wouter, Tailwind CSS 4 and Lucide icons. No new dependencies.

## Commands
- Build: `pnpm build`
- Type check: `pnpm check`
- Tests: `pnpm exec vitest run` (repository currently has no test files; this must be disclosed if still true)

## Project Structure
- `client/src/pages/Home.tsx`: booking flow, navbar and all page CTA entry points.
- `client/src/lib/contact.ts`: central WhatsApp destination/helper.
- `client/src/index.css`: existing BrightNest tokens and styles; only minimal additions if required.

## Code Style and Design Read
Example: `<a href={quoteHref} target="_blank" rel="noreferrer">Get a Quote on WhatsApp</a>`.
Preserve the current Quiet British Home Editorial styling: warm ivory, BrightNest mint, deep ink, existing serif/sans pairing, rounded controls and current spacing/interaction language. Mode: Redesign · Preserve. Brand fidelity: 10/10; variance and motion remain unchanged. Additions must look native to the current interface.

## Scope / Acceptance Criteria
1. Keep the existing three-step booking experience and its appearance; do not replace or remove the current booking section.
2. Continue collecting existing useful details (service, visit rhythm, property size, preferred date/time, postcode, name, email and phone), and retain current service/add-on selections and privacy consent.
3. Add useful free-text cleaning/access instructions if not already captured; make it optional. Do not request payment or claim that a booking is confirmed.
4. Update the review step to clearly state that WhatsApp opens for a quote request and that BrightNest must confirm price/availability.
5. Replace the final backend-submit action with a `wa.me/447859293986` click-to-chat link containing a concise, URL-encoded summary of the customer's entered details. Open in a new tab/window and retain the form if the user returns.
6. Validate required fields and consent before allowing the WhatsApp handoff. Avoid sending any details not shown in the review summary.
7. Add a visible navbar `Get a Quote` CTA that scrolls to/opens the existing booking form; keep current nav labels/routes and responsive behavior.
8. Update relevant hero, service-card and booking CTAs to enter the same form (preselect the requested service where applicable), not bypass it to a generic WhatsApp message.
9. Preserve the current brand assets, typography, colors, component patterns, accessibility labels, and mobile layout.
10. Build and typecheck pass; inspect final diff for any accidental visual/route changes. Commit and push only after verification.

## Boundaries
- Always: keep the form in-page; preserve consent and validation; encode WhatsApp message safely; explain that a quote/request is not a confirmed booking.
- Ask first: collecting or sharing additional sensitive information, removing customer contact fields, changing privacy/legal wording materially, or implementing WhatsApp Business API/backend automation.
- Never: put credentials in the WhatsApp URL; imply automatic booking confirmation or payment; discard form state on return.

## Testing Strategy
Run `pnpm build` and `pnpm check`. Add focused tests for message construction/encoding if the project test setup supports it without introducing unnecessary dependencies. Vitest currently has no existing test files.

## Open Questions
None blocking. Use the existing form's current services and data fields. Keep address information to postcode only, as today.
