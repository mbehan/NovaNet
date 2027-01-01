# Pages

Pages hold content that does not belong in the feed, such as an introduction, a list of projects or a privacy policy. They use the same content blocks as posts and the website's theme. They never appear in the post feed, emoji filters, RSS, JSON Feed or prepared post data.

`pages.json` sits beside `posts.json` and contains one array of pages:

```json
[
  {
    "id": "about",
    "title": "About me",
    "emoji": "👋",
    "listed": true,
    "content": [
      { "type": "paragraph", "text": "Hello from my own website!" }
    ]
  },
  {
    "id": "privacy",
    "title": "Privacy",
    "date": "2026-12-16",
    "content": [
      { "type": "paragraph", "text": "This website collects nothing about you." }
    ]
  }
]
```

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | Required string | The page's address. Start with a letter and use lowercase letters, numbers and hyphens. Each page needs its own. |
| `title` | Required string | Plain text shown at the top of the page, in the list of pages and in the browser's title. |
| `content` | Required array | One or more [content blocks](../CLIENT_APPLICATION_SPEC.md#4-content-blocks), exactly as in a post. |
| `listed` | Optional boolean | `true` adds the page to the list in the profile area, unless `features.hideNavigation` hides the list. Omitted or `false` leaves it out; the page still opens from its address. |
| `emoji` | Optional string | A Unicode emoji shown beside the title and in the list. |
| `date` | Optional string | A `YYYY-MM-DD` date shown at the end as “Updated 16 Dec 2026”. |

The list of pages follows the order of the file and appears when at least one page is listed. Pages are public whether or not they are listed. Do not use an unlisted page for private information.

## Addresses And Links

The address of a page is the website's address followed by `?page=` and its `id`, such as `https://example.com/?page=about`. A number still opens that page of the feed, so `?page=2` is unaffected. Changing an `id` changes the address and breaks existing links.

To link to a page from a post, another page or a profile link, use its full address. On a website at the root of its domain, `/?page=about` also works in text and opens in the same tab.

## One File

All pages share one file because the list needs every title and the order, and because adding, renaming or reordering pages then changes a single file. Every view loads it, so keep large media in files under `assets/`, as for posts.

The file is optional. A website without it, or with an empty array, has no pages and looks the same as before. An unusable file hides the list and leaves posts unaffected.

## Moving Existing HTML Pages

Hand-written HTML pages inside the website folder keep working. To move one, copy its content into `pages.json`. Leave a small HTML file at the old address that redirects to the new one, so existing links continue to work:

```html
<!doctype html>
<meta charset="utf-8">
<title>About me</title>
<link rel="canonical" href="https://example.com/?page=about">
<meta http-equiv="refresh" content="0; url=https://example.com/?page=about">
<p><a href="https://example.com/?page=about">About me</a></p>
```

Pages need JavaScript, like the rest of the website. Keep a hand-written HTML file when a page must work without it.
