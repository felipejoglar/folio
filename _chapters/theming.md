---
order: 5
chapter: 4
part: "Customization"
title: "Light and dark themes"
sections:
  - "Using the toggle"
  - "Following the system theme"
  - "Changing the theme colors"
---

Folio comes with light and dark themes built in. Readers can switch between them
or let the page follow their device setting, and their choice is remembered on
their next visit. This chapter shows how that works for readers and how to change
the colors.

![Light and dark theme comparison]({{ site.baseurl }}/assets/img/theme-toggle.png)

## Using the toggle

Every page has a theme button (the sun/moon icon in the corner). Clicking it
switches between light and dark, and the choice is saved automatically — when the
reader comes back, the book opens in the theme they picked.

There is nothing to set up; the toggle works out of the box.

## Following the system theme

Until a reader clicks the toggle, the book matches their operating system or
browser setting: readers using dark mode on their device see the dark theme, and
everyone else sees the light theme. As soon as someone uses the toggle, their
manual choice takes over from then on.

## Changing the theme colors

The light colors come from `assets/css/variables.css` (covered in the previous
chapter). The dark colors live in `assets/css/theme.css`. To restyle dark mode,
edit the `R, G, B` values there:

```css
:root[data-theme="dark"] {
  --color-text: 226, 232, 235;
  --color-background: 18, 26, 31;
  --color-link: 226, 232, 235;
}
```

Two tips:

- Use **bare `R, G, B` numbers**, just like the light colors — no `#`, no
  `rgb()`.
- `theme.css` lists the dark values twice: once for readers who chose dark with
  the toggle, and once for readers whose device is set to dark. Update both
  blocks with the same colors so the two ways of getting dark mode look
  identical.
