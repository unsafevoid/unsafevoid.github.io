# unsafevoid

A minimal, tool-agnostic tech journal built with [Hugo](https://gohugo.io/). The site has no theme or runtime dependencies; Hugo renders the templates and assets into a static site.

## Local development

Install Hugo, then run:

```sh
hugo server
```

Build the production site into `public/` with:

```sh
hugo --minify
```

## Writing

Create a post from the included archetype:

```sh
hugo new posts/my-post.md
```

Add a short description, tags, and any relevant concepts in the post's front matter. Posts are drafts until `draft` is set to `false`. The concepts taxonomy is intended for durable ideas such as `state`, `identity`, and `failure`; tags can be more specific.

Pushes to `main` build and publish the site with GitHub Pages.
