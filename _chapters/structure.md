---
chapter: 1
part: "Getting Started"
title: "Project structure"
sections:
  - "Adding a chapter"
  - "Front matter reference"
  - "Parts and ordering"
  - "Cover page and config"
---

This chapter shows how to add chapters to your book and order them correctly.

## Adding a chapter

Every chapter is a single Markdown file inside the `_chapters/` folder. The
filename becomes the page's URL:

```
_chapters/structure.md  →  /structure/
```

To add a new chapter, create a new `.md` file in `_chapters/` and give it the
front matter described below. You don't need to set a layout — chapters are
styled automatically.

## Front matter reference

The YAML block at the top of each chapter defines its metadata:

```yaml
---
chapter: 1
part: "Getting Started"
title: "Project structure"
sections:
  - "Adding a chapter"
  - "Front matter reference"
---
```

| Key        | Type   | Purpose                                                        |
|------------|--------|---------------------------------------------------------------|
| `chapter`  | number | Orders chapters across the whole book. Omit it for unnumbered front matter like the preface. |
| `part`     | string | Groups chapters into a book *part* (a heading in the TOC).     |
| `title`    | string | The chapter title, shown in the header, TOC, and `<title>` tag.|
| `sections` | list   | Section names used to build the in-page index, the sidebar links, and anchor URLs. |

> **Important:** the strings in `sections` must match your `## ` (H2) headings
> in the body. Each entry is turned into an anchor with Jekyll's `slugify`
> filter, so `"Cover page and config"` links to `#cover-page-and-config`. If a
> heading and its `sections` entry drift apart, the link will 404 in-page.

## Parts and ordering

Two front-matter keys work together to organize the book:

- **`chapter`** sorts every chapter numerically. Make the numbers globally
  sequential (1, 2, 3 …) so the parts also appear in the right order.
- **`part`** groups consecutive chapters under a shared heading in the table of
  contents.

Chapters **without** a `chapter` number sort first, which is how the preface
appears before Chapter 1. A part named `"Preface"` (or a chapter with no part)
shows a divider instead of a part title in the table of contents.

```
Preface                    ← no `chapter`, no part title (just a rule)
Part: Getting Started
  Chapter 1  Project structure
  Chapter 2  Writing content
Part: Customization
  Chapter 3  Styling and CSS architecture
  …
```

## Cover page and config

The landing page is `index.html`. It uses `layout: home` and pulls everything
from `_config.yml`:

```yaml
title: "Folio"
author: "Your Name"
subtitle: "A Jekyll template for writing books"
lang: "en"
```

- `title` — appears on the cover, in the menu, and in every page's `<title>`.
- `subtitle` — the tagline under the title on the cover.
- `author` — shown on the cover and in the footer copyright line.
- `lang` — sets the `<html lang="…">` attribute (defaults to `en`).

The cover renders these three lines automatically and then shows the
"Start reading" button and the full table of contents. The next chapter covers
writing the content itself.
