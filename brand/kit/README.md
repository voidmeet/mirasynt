# Mirasynt logo kit: Eight pieces

Mirasynt has eight letters, and the name means "look at in wonder" (Latin *mirari*) and "put together"
(Greek *syntithenai*). So the m is made of eight simple shapes, and the same eight shapes make every
picture on the site.

## Which file to use

| Background | Wordmark | Symbol |
| --- | --- | --- |
| Dark (plum, indigo, forest, photos) | `mirasynt-wordmark-on-dark` | `mirasynt-symbol-on-dark` |
| White or light | `mirasynt-wordmark-on-light` | `mirasynt-symbol-on-light` |
| Pista, rose, marigold, sky | `mirasynt-wordmark-plum` | `mirasynt-symbol-plum` |
| One-colour print, stamps, engraving | `-black` or `-white` | `-black` or `-white` |
| App icon, social profile picture | | `mirasynt-app-icon` |

Use the SVG files where you can, and the PNG files (transparent, 1600 px wide wordmarks, 1024 px symbols) where you can't.

On light backgrounds the round piece is plum, because a white circle would disappear.

## Colours

| Name | Hex | Use |
| --- | --- | --- |
| Plum | `#35093A` | Text on light, main dark background |
| Pista | `#C9E265` | Buttons, two pieces |
| Rose | `#FF7FB0` | Two pieces, section colour |
| Marigold | `#FFB21A` | Two pieces, section colour |
| Sky | `#5CC8F2` | One piece, section colour |
| White | `#FFFFFF` | The round piece on dark, text on dark |

Text on pista, rose, marigold and sky is always plum, never white.

## Type

Familjen Grotesk, bold for headings and regular for text (SIL Open Font License, free for commercial use).

## Rules

- Keep clear space around the logo of at least one square piece of the m.
- Smallest sizes: wordmark 80 px or 20 mm wide, symbol 16 px or 5 mm wide.
- Don't recolour single pieces, move them inside the logo, add outlines or shadows, or stretch it.
- Rearranging the eight pieces is for pictures only. The logo is always the m.

## Rebuild

`npm run brand` writes every file here, and the web icons, from `lib/blocks/pieces.ts` and
`components/brand/logo-data.ts`.
