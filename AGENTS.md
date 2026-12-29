# Design guidelines

## Direction
Astha's portfolio is an antique botanical journal: romantic, thoughtful, artistic, and readable. The references combine painted wildflowers, expressive pink lilies, and detailed vintage floral engraving. Use them as aesthetic inspiration, not as a template to copy.

## Visual language
- Use the CSS custom properties in `src/index.css` for the core palette: burgundy, dusty rose, antique cream, paper, olive, ink, and rules.
- Favor elegant serif typography for editorial headlines and body copy; reserve the small, widely tracked sans serif for folios and labels.
- Build layered, asymmetrical compositions with paper edges, fine borders, botanical details, and subtle distressed texture. Leave room for the content to breathe.
- Use original botanical artwork and decorative details with intention. Keep contrast and text legibility strong over textured surfaces.
- Avoid gradients, glassmorphism, generic component libraries, excessive rounded cards, and conventional SaaS layouts.

## Implementation
- Keep layouts responsive from narrow mobile screens through desktop. Preserve the editorial hierarchy when stacking elements.
- Use semantic HTML, meaningful accessible labels, visible keyboard focus, and decorative artwork hidden from assistive technology where appropriate.
- Keep navigation honest: sections not yet implemented should not link to nonexistent destinations. Replace the placeholder labels with working links as those sections are built.
- Reuse and extend the existing design tokens and visual patterns rather than introducing unrelated styles.
- Run `npm run build` after changes.

## Artwork and image sourcing
- Do not generate artwork or imagery using AI for this portfolio.
- Use only Astha's original photographs, assets supplied by Astha, or appropriately licensed historical artwork. Do not use stock photographs to depict her engineering work.
- The existing `src/assets/botanical-oil.png` is AI-generated legacy artwork and is retained temporarily at Astha's request. Replace it when she supplies a suitable historical artwork asset, preserving the floral collage composition, including both the main print and fabric layer.
- Record each artwork or photograph's creator, source, license or permission, and any attribution requirements before adding it. Do not assume that a historical work's photographic reproduction is freely licensed.
- Project image placeholders must stay neutral until real photographs or diagrams are supplied. Store project information centrally in `src/data/projects.ts`.
