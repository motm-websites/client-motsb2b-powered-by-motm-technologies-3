---
name: Tailwind v4 custom color token registration
description: Raw palette tokens (--navy, --light-grey, etc.) must be in @theme inline or bg-*/text-* utilities silently fail — producing invisible text on dark sections.
---

## Rule
Every custom color used as a Tailwind utility (`bg-navy`, `text-navy`, `bg-light-grey`, etc.) **must** be declared in the `@theme inline` block as `--color-<name>: hsl(var(--<name>))`. Without this, Tailwind v4 generates `background-color: var(--color-navy)` which resolves to `undefined` → transparent background.

## Why
In Tailwind v4, utilities are generated only from theme tokens declared in `@theme`. CSS variables in `:root` alone (e.g. `--navy: 210 56% 18%`) are NOT auto-discovered. The result is a silent failure: `bg-navy` compiles fine but has no visual effect. Combined with `text-white` (a built-in that always works), this creates **white text on a white background = invisible text** on every dark section.

## How to apply
In `src/index.css`, the `@theme inline` block must contain:
```css
--color-navy: hsl(var(--navy));
--color-blue: hsl(var(--blue));
--color-teal: hsl(var(--teal));
--color-light-blue: hsl(var(--light-blue));
--color-light-grey: hsl(var(--light-grey));
--color-dark-text: hsl(var(--dark-text));
```
Any new palette token added to `:root` must get a matching `--color-*` entry in `@theme inline` before it can be used as a Tailwind utility class.
