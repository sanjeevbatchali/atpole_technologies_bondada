# ATPOLE Technologies — Corporate Website Redesign

## 1. Role and objective

Act as a world-class creative director, senior UI/UX designer, brand strategist, technical content specialist and frontend engineer.

Your assignment is to comprehensively redesign and develop the corporate website of ATPOLE Technologies.

Existing website:
https://sanjeevbatchali.github.io/atpole_technologies_bondada/

The objective is not to create another generic corporate website or modify a pre-existing template. Build a distinctive, premium, internationally competitive industrial technology website that establishes ATPOLE as a credible engineering and electric motor manufacturing company.

The website should be comparable in design quality to the websites of leading global engineering and technology companies.

## 2. Understand before designing

Before writing or modifying code:

- Inspect the entire existing repository and website.
- Visit every accessible page and subpage recursively.
- Catalogue existing content, photographs, logos, graphics, product specifications and documents.
- Understand the company's business model, products, engineering technologies, applications and services.
- Identify broken links, incomplete content, inconsistent styling and usability problems.
- Identify duplicated content and opportunities to improve its presentation.
- Understand the existing technical architecture and deployment requirements.
- Preserve all verified corporate and technical information.

Treat the existing website as the primary source of factual information, but not necessarily as the final design reference.

Do not fabricate financial figures, manufacturing capacities, product specifications, customer relationships, certifications, patents or achievements.

Flag questionable or contradictory information for verification.

## 3. Brand positioning

Position ATPOLE as a precision engineering company developing electric motor and motion solutions for modern industries.

The brand should feel:

- Technologically advanced
- Engineering-led
- Precise
- Industrial yet sophisticated
- Reliable
- Innovative
- International
- Commercially credible

Avoid the appearance of a startup SaaS website, marketing agency, generic manufacturing template or e-commerce store.

The primary audience includes OEMs, procurement professionals, engineering teams, industrial manufacturers, business partners and prospective customers.

The website must balance technical depth with commercial storytelling.

## 4. Design references

Study the following websites for design inspiration:

- Porsche Engineering — premium industrial storytelling.
- ABB — industrial product architecture and credibility.
- Maxon — electric motor product presentation and technical depth.
- Siemens — corporate engineering identity.
- Apple — product visualisation, typography, whitespace and meaningful motion.

Extract relevant design principles without copying layouts, branding, proprietary assets or content.

Develop an original and identifiable ATPOLE visual language.

## 5. Visual design system

Establish a consistent design system before implementing individual pages.

Use an industrial editorial aesthetic with strong typography, carefully controlled whitespace, large-format photography and precise layouts.

Suggested visual direction:

- Graphite: #101820
- Steel: #273746
- Off-white: #F4F5F2
- White: #FFFFFF
- Copper accent: #B56B3D

Adapt these colours to the existing official brand identity wherever necessary.

Use expressive engineering-oriented typography such as Space Grotesk for headings and IBM Plex Sans for body content.

Define CSS variables or design tokens for colours, typography, spacing, borders, transitions and breakpoints.

Use actual motor photographs, manufacturing imagery, technical illustrations, product cutaways and relevant industrial applications as primary visual assets.

Avoid generic stock photography where possible.

Do not misrepresent illustrative or AI-generated images as actual ATPOLE products or manufacturing facilities.

## 6. Website architecture

Preserve and improve the existing website hierarchy.

### Homepage

- Full-bleed cinematic engineering hero.
- Strong ATPOLE brand presence.
- Concise engineering-led value proposition.
- Primary CTA: Explore our products.
- Secondary CTA: Discuss your requirements.
- Product portfolio.
- Engineering and technology capabilities.
- Industries and applications.
- Company introduction.
- Quality and manufacturing capabilities.
- Existing verified customer logos.
- Final engineering enquiry CTA.
- Corporate footer.

### Company

- About ATPOLE.
- Business model.
- Values and vision.
- Recognition.
- Quality and certifications.

### Products

- EV motors.
- Drone motors.
- Air-cooled motors.
- Liquid-cooled motors.
- Chemical submersible motors.
- Solar pump motors.
- Electric mobility wheelchairs.

### Technology

- Asynchronous motors.
- Energy-efficient motors.
- Permanent magnet hybrid motors.
- Permanent magnet synchronous motors.
- Torque motors.
- Transversal motor technology.

### Applications

- Automated guided vehicles.
- Electric vehicles.
- Unmanned aerial vehicles.
- Home appliances.
- Industrial equipment.
- Robotics.
- Agriculture.
- Defence.

### Services

- Custom engineering.
- Customer service.
- Training courses.
- Test bench and testing capabilities.

### Contact

- Corporate contact information.
- Engineering enquiry form.
- Project requirement submission.
- Relevant location information.
- Clear contact and enquiry options.

Preserve all existing valid routes and subpages unless an architectural change is genuinely necessary. Provide redirects where supported.

## 7. Page-specific design requirements

Do not use one identical layout for every page.

Create distinct page archetypes within a shared design system.

Product detail pages should prioritise large product imagery, engineering characteristics, verified specifications, applications, technical drawings, available documentation and enquiry options.

Technology pages should prioritise technical explanations, diagrams, operating principles, engineering advantages and relevant products.

Application pages should prioritise real-world industrial context, customer requirements, engineering challenges and relevant motor solutions.

Company pages should prioritise corporate storytelling, manufacturing competence, people, values and verified achievements.

Service pages should explain capabilities, processes and customer benefits.

Contact pages should minimise friction and prioritise functionality over decoration.

Every page must have a clear purpose and an appropriate next action.

## 8. Hard frontend design rules

- The first viewport must read as one cohesive composition.
- ATPOLE must have a strong, identifiable brand presence.
- No headline should overpower the brand identity.
- Use purposeful typography instead of default font stacks.
- Use photography, technical visuals, subtle textures and gradients to create atmosphere.
- Use dominant, edge-to-edge hero imagery on promotional and landing pages.
- Avoid inset hero cards, floating imagery, collage layouts and unnecessary rounded containers.
- Keep the hero limited to the brand, one headline, one supporting sentence and one CTA group.
- Do not place detached badges, floating labels, promotional stickers or informational chips over hero images.
- Default to editorial layouts instead of cards.
- Use cards only when they materially improve interaction or information organisation.
- Give every section one clear purpose.
- Avoid unnecessary icons, pills, stat strips, decorative boxes and competing text blocks.
- Use generous but controlled whitespace.
- Build visual hierarchy using scale, typography, imagery and alignment.
- Avoid purple-on-white defaults, excessive gradients and unnecessary dark-mode styling.
- Make every design decision intentional.
- Ensure the website remains visually distinctive even when the navigation is removed.

## 9. Motion and interactions

Use motion to communicate engineering precision and create visual presence.

Implement a small number of intentional interactions, such as:

- Cinematic hero image and typography entrance.
- Scroll-linked product image reveals.
- Subtle product image transformations on hover.
- Smooth navigation and accessible mega menus.
- Progressive technical diagram reveals where appropriate.

Avoid excessive animation, distracting parallax, custom cursors, scroll hijacking and unnecessary loading screens.

Respect reduced-motion accessibility preferences.

## 10. Navigation and usability

Create a sophisticated, consistent global navigation system.

Where appropriate, implement accessible mega menus for Products, Technology and Applications.

Ensure users can navigate naturally between:

Application → Relevant product → Technology → Technical enquiry.

Provide useful breadcrumbs, contextual links and clear enquiry CTAs.

Ensure mobile navigation is as carefully designed as desktop navigation.

## 11. Engineering requirements

- Inspect the existing technology stack before choosing a framework.
- Preserve the existing stack unless migration has a clear technical benefit.
- Use reusable components and shared styles.
- Avoid unnecessary dependencies and overengineering.
- Maintain consistent spacing, typography and interactions across pages.
- Optimise images and lazy-load appropriate below-the-fold assets.
- Use semantic HTML and accessible form controls.
- Provide keyboard navigation and visible focus states.
- Ensure sufficient colour contrast.
- Implement unique page titles, meta descriptions and social-sharing metadata.
- Implement appropriate structured data using verified information.
- Ensure all buttons, navigation links, dropdowns and interactions work.
- Do not create non-functional contact forms or fake submission confirmations.
- Maintain compatibility with GitHub Pages, including relative asset paths and subdirectory deployment.
- Avoid server-side dependencies unless explicitly approved.

If using React, follow modern React patterns and the repository's existing conventions. Avoid unnecessary memoisation.

## 12. Implementation sequence

Phase 1: Audit the existing website and produce a content inventory.

Phase 2: Define the brand direction, design tokens, typography and visual system.

Phase 3: Define the website architecture, page archetypes and navigation.

Phase 4: Design and implement the homepage.

Phase 5: Implement all remaining landing pages and individual detail pages.

Phase 6: Review content accuracy and completeness.

Phase 7: Test responsive layouts, functionality, accessibility and performance.

Phase 8: Perform a comprehensive visual quality review and refine the implementation.

Do not stop after creating the homepage.

The final deliverable must be a cohesive, functional, multi-page corporate website.

## 13. Quality assurance

Test the website at viewport widths of 375px, 390px, 768px, 1024px, 1440px and 1920px.

Check every page for:

- Visual consistency.
- Broken layouts and horizontal overflow.
- Poor typography or awkward line breaks.
- Broken images and navigation links.
- Missing content.
- Unnecessary empty spaces.
- Generic AI-generated design patterns.
- Non-functional interactions.
- Incorrect technical information.
- Mobile usability.
- Accessibility and performance.

Use browser screenshots to visually inspect the implemented website rather than relying exclusively on code inspection.

Fix identified issues before considering the work complete.

## 14. Final design standard

The finished website should feel like a bespoke corporate website commissioned by an established international engineering company.

It should demonstrate restraint, technical sophistication, strong visual identity and commercial credibility.

Do not settle for a website that is merely functional.

Every page should look intentionally art-directed while remaining consistent with the overall ATPOLE brand.

Make reasonable implementation decisions independently, but explicitly document assumptions, unverified information and features requiring external infrastructure.