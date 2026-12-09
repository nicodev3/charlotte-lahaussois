---
name: Charlotte Lahaussois
description: A modern, open and calm visual system in blue-grey, linen and mint.
colors:
  bg: "#f7f8fa"
  fg: "#243f4a"
  primary: "#2e5654"
  primary-fg: "#ffffff"
  button: "#267a6d"
  button-hover: "#1f6459"
  accent: "#eef0f5"
  muted: "#53656f"
  linen: "#efe7dc"
  mint: "#c4dcda"
  rule: "#cbd3d8"
  deep: "#213f45"
typography:
  display:
    fontFamily: "Manrope, sans-serif"
    fontSize: "clamp(3.5rem, 5.6vw, 5.1rem)"
    fontWeight: 500
    lineHeight: 1.055
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Manrope, sans-serif"
    fontSize: "clamp(2rem, 3.4vw, 2.875rem)"
    fontWeight: 500
    lineHeight: 1.18
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Manrope, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Manrope, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.8
  label:
    fontFamily: "Manrope, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.4
  interior-display:
    fontFamily: "Manrope, sans-serif"
    fontSize: "clamp(2.5rem, 4.8vw, 4.25rem)"
    fontWeight: 500
    lineHeight: 1.12
    letterSpacing: "-0.035em"
  interior-headline:
    fontFamily: "Manrope, sans-serif"
    fontSize: "clamp(1.75rem, 3vw, 2.5rem)"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "-0.035em"
  interior-title:
    fontFamily: "Manrope, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: "-0.015em"
  interior-body:
    fontFamily: "Manrope, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.95
  interior-lead:
    fontFamily: "Manrope, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.85
  supporting:
    fontFamily: "Manrope, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.85
  metadata:
    fontFamily: "Manrope, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 400
  panel-headline:
    fontFamily: "Manrope, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "-0.035em"
  price:
    fontFamily: "Manrope, sans-serif"
    fontSize: "4.5rem"
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: "-0.035em"
  price-unit:
    fontFamily: "Manrope, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: "-0.035em"
rounded:
  selection: "0.375rem"
  control: "0.5rem"
  menu: "0.75rem"
  xl: "0.875rem"
spacing:
  xs: "0.25rem"
  sm: "0.5rem"
  md: "0.75rem"
  base: "1rem"
  comfortable: "1.25rem"
  lg: "1.5rem"
  xl: "2rem"
  panel: "2.5rem"
  wide: "3rem"
  column: "5rem"
components:
  button-primary:
    backgroundColor: "{colors.button}"
    textColor: "{colors.primary-fg}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "1rem 1.5rem"
  button-primary-hover:
    backgroundColor: "{colors.button-hover}"
  button-small:
    backgroundColor: "{colors.button}"
    textColor: "{colors.primary-fg}"
    rounded: "{rounded.control}"
    padding: "0.875rem 1.125rem"
  panel-linen:
    backgroundColor: "{colors.linen}"
    textColor: "{colors.fg}"
    rounded: "{rounded.xl}"
    padding: "{spacing.panel}"
  panel-mint:
    backgroundColor: "{colors.mint}"
    textColor: "{colors.fg}"
    rounded: "{rounded.xl}"
  selection-active:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.fg}"
    rounded: "{rounded.selection}"
    padding: "{spacing.md}"
  field:
    backgroundColor: "{colors.primary-fg}"
    rounded: "{rounded.control}"
---

# Design System: Charlotte Lahaussois

<!-- impeccable:design-map -->
Name: Charlotte Lahaussois
Colors: primary: primary #2e5654; secondary: linen #efe7dc; neutral: bg #f7f8fa; primary: deep #213f45; secondary: mint #c4dcda; neutral: fg #243f4a; neutral: muted #53656f; neutral: rule #cbd3d8
Fonts: Manrope (display, headline, title, body, label, interior-display, interior-headline, interior-title, interior-body, interior-lead, supporting, metadata, panel-headline, price, price-unit)
Spacing: xs 0.25rem, sm 0.5rem, md 0.75rem, base 1rem, comfortable 1.25rem, lg 1.5rem, xl 2rem, panel 2.5rem, wide 3rem, column 5rem
Radius: selection 0.375rem, control 0.5rem, menu 0.75rem, xl 0.875rem
North Star: "Les perspectives"
Rules:
- The Ground-and-Ink Rule. Keep prose on clearly contrasting grounds; muted colors carry supporting information, while the primary action retains a filled teal treatment.
- The One-Family Rule. Use Manrope across display, prose and controls; hierarchy comes from scale, weight, spacing and contrast.
- The Tonal Depth Rule. Establish separation through ground, spacing and rules before introducing elevation.
Don't:
- Don't replace the established Manrope hierarchy with an unrelated display family.
- Don't add routine shadows or hover lifts to the existing flat components.
- Don't treat the homepage's section sequence or exact composition as a site-wide template; surface strategy belongs in its surface brief.
Do:
- Do reuse the normative frontmatter tokens and the source stylesheet when extending this world.
- Do preserve visible focus and native keyboard behavior for interactive controls.
- Do keep motion tied to state and honor reduced-motion preferences.
- Do let large headings, open space and tonal surfaces establish hierarchy.
Full: .impeccable/design-full.md (read a section when you need its detail)
