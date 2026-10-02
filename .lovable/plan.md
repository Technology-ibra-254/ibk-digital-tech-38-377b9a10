# Windows Insider–inspired site-wide redesign

## Goal
Rebuild the full iBK Digital Tech experience around the visual language and interaction patterns of the Windows Insider website while preserving iBK’s content, services, project data, routes, assets, and brand identity. The result will closely follow the reference’s composition and UX without copying Microsoft names, copy, logos, or illustrations.

## Visual direction
- Use a clean white-first canvas with pale blue feature bands, iBK blue as the main action color, and restrained red/yellow brand accents.
- Standardize typography around a Segoe UI–style system sans stack, with bold but controlled headings and readable body copy.
- Replace the current editorial/poster styling, dark cinematic panels, gradients, decorative textures, glass effects, and oversized uppercase type.
- Use medium corner radii only on image-led feature panels and cards; keep controls compact and mostly square.
- Adopt the reference’s generous whitespace, wide content container, quiet dividers, small shadows, and consistent vertical rhythm.

## Homepage
- Rebuild the header as a compact white Microsoft-style navigation bar using the iBK logo, existing destinations, dropdowns, search/contact actions, and a simplified mobile menu.
- Rework the hero into a wide pale-blue carousel: left-aligned slide copy and CTA, large image area, compact carousel controls, and two stacked supporting feature cards.
- Add a slim sticky section-navigation row below the hero for Services, Tools, Projects, Testimonials, FAQ, and Contact.
- Restyle every existing homepage section into the reference’s alternating layouts:
  - clear section eyebrow and headline
  - image/content split feature areas
  - icon-and-copy benefit rows
  - numbered process layouts where appropriate
  - restrained image cards for services and projects
  - simple testimonial and FAQ treatments
- Preserve all current iBK copy, prices, links, slide behavior, project entries, and functionality.

## Shared components
- Create reusable page-shell, section-heading, inner-page hero, feature-card, CTA, and footer patterns so every route follows one system.
- Update buttons, fields, tabs, chips, accordions, menus, cards, and dialogs to the same sizing, radius, typography, focus, and interaction rules.
- Replace bespoke page-level color and font combinations with semantic global tokens.
- Remove or neutralize conflicting legacy animations and use subtle fade/translate transitions only where they aid orientation, respecting reduced-motion settings.

## Inner pages
Apply the same system to all public routes, grouping them by experience:
- Services, service detail, tools, and technology detail: pale image-led page hero, section navigation, content/image splits, structured benefit and pricing cards.
- Store and project detail: clean catalogue filters, reference-style image cards, clear detail layout, and retained in-site project webviews/download behavior.
- Booking and Apply: reference-style guided form layout with a clear side stepper, compact fields, reassurance content, and existing submission/PDF/share behavior intact.
- Profile: image-led introduction, clean biography sections, expertise rows, company facts, and contact actions.
- FAQ, Tech Tips, Streaming, Terms, Privacy, Contact, and Not Found: consistent inner-page masthead, reading width, cards/accordions, navigation, and footer.
- Retain the existing no-auth public experience, pricing rules, downloads, WhatsApp/email links, dark-mode option, and all functional flows.

## Footer
- Replace the tarmac/image treatment with a spacious Microsoft-style light footer.
- Organize services, projects, contact, legal links, social links, payment methods, location, and copyright into quiet multi-column groups.
- Keep the existing message action and payment options, but present them with the same compact control language as the rest of the redesign.

## Responsive and quality checks
- Match the reference’s mobile behavior: stacked hero content, horizontally scrollable section links where needed, single-column feature cards, readable forms, and compact navigation.
- Verify representative desktop and mobile views for the homepage, services, store, project detail, booking, profile, terms, and footer.
- Validate navigation, carousel controls, filters, forms, downloads, project webviews, dark mode, reduced motion, focus states, and overflow.
- Resolve build, runtime, console, and broken-asset errors before completion.

## Technical approach
- Centralize the new visual tokens and shared layout utilities in the global design system.
- Refactor common page presentation into small reusable React components before updating route families.
- Preserve data and business logic; this is a presentation and interaction-system redesign, not a content or backend rewrite.
